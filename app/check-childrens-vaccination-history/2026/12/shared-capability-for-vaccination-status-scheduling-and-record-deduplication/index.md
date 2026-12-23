---
title: A shared capability for vaccination status, scheduling and record deduplication
description: The vaccination schedule, status engine and record deduplication approach we've built, and the options for making them available to other teams and systems.
date: 2026-12-10
tags:
  - MMR vaccine
  - deduplication
  - vaccination status
  - FHIR
  - interoperability
---

As part of our alpha, we've been investigating how to accurately determine a patient's vaccination history, status and schedule, as laid out in [our approach to using clinical judgement to improve vaccination record deduplication](/check-childrens-vaccination-history/2026/07/using-clinical-judgement-to-improve-vaccination-record-deduplication/).

Our investigation has covered 3 difficult problems:

- how to model the [Green Book](https://www.gov.uk/government/collections/immunisation-against-infectious-disease-the-green-book) immunisation guidelines so they are readable by both people and computers
- how to decide which recorded vaccinations are valid, and work out which vaccinations a patient still needs and when
- how to reliably choose the best record from a set of duplicates, to use in calculations and to show to parents and clinicians

To solve them, we've produced a codified vaccination schedule, a vaccination status engine and a deduplication approach that other teams can reuse. They're mainly for teams building vaccination services, who can use them to work out status or recommend doses without reimplementing the same logic.

This post explains what each one does, and the options for making them available to other teams and systems.

## What we've built

**A codified vaccination schedule.** The Green Book rules are written as small [YAML](https://yaml.org/) files (a plain-text data format designed for both people and computers to read). They cover eligibility, dose ages, intervals, target diseases, seasons and catch-up doses.

**A vaccination status engine.** A program that loads the YAML files and enforces the rules described in them to produce a patient's vaccination status. It works out which recorded doses are valid, which are still needed and when each is due, and gives a reason for any dose it rejects. It comes with a large set of YAML test cases.

**A deduplication approach.** An algorithm that reliably chooses the best vaccination record from a set of records that share the same date, programme and patient.

Each of these is useful on its own, but together they can enable a service to go from a set of raw records to a clear, auditable picture of a patient's vaccination status.

![Diagram of the pipeline: raw vaccination records are deduplicated, checked against a codified schedule by a status engine, and produce an auditable output of doses, status and recommendations](pipeline.svg '**Figure 1:** The pipeline from raw records to an auditable vaccination status')

## Routes and packaging options

Broadly, there are 2 routes for making this available to other teams:

- putting the capability inside the [Immunisation FHIR API](https://digital.nhs.uk/developer/api-catalogue/immunisation-fhir-api), using the records that already exist there
- providing it as a self-contained solution that teams use with their own records

> [!NOTE]
> The sharing approaches in this post are proposals. We're still working through the open questions at the end of the post.

### Using records inside the Immunisation FHIR API

[FHIR](https://fhir.hl7.org/) (Fast Healthcare Interoperability Resources) is an existing standard for sharing health data, and the Immunisation FHIR API already uses it. It already has resources for [evaluating](https://hl7.org/fhir/immunizationevaluation.html) whether a recorded vaccination is valid and for [recommending](https://hl7.org/fhir/immunizationrecommendation.html) future doses, so we wouldn’t need to create any new formats.

The suggested approach would add a new endpoint to the Immunisation FHIR API. Given a patient identifier, it would return the patient's vaccination doses, an evaluation for each dose and an overall recommendation for the patient.

The response would also refer to the version of the guidance it used for the forecast, allowing this to be audited later. The evaluations and recommendations would be calculated every time the service is invoked, rather than being stored in a database.

Some service providers may have their own vaccination records that don’t exist in the Immunisation FHIR API. The endpoint would also support services providing their own vaccination records which, along with the records that exist in the Immunisation FHIR API, would then be used for evaluation and recommendation calculations.

FHIR also has a mechanism for [linking](https://hl7.org/fhir/linkage.html) duplicate records. When a team retrieves all records for a patient through the usual search endpoint, the response would include these links, marking one as the best record and the others as alternates. As with the evaluations, these would be calculated when the search is made rather than stored in a database.

This route has clear benefits. Service providers who are already authorised and integrated with the Immunisation FHIR API would get the capability with little new client work. It would be one implementation, reviewed and assured once, rather than per service.

The constraints are mostly about coverage and inputs:

- not all teams use the Immunisation FHIR API, for example those with low-latency requirements
- teams may have their own records that don’t exist in the Immunisation FHIR API. Any deduplication, status or schedule calculations need to take these into account
- there may need to be changes to the API itself. It currently treats MMR (measles, mumps and rubella) and MMRV (measles, mumps, rubella and chickenpox) as separate vaccinations, but both can affect a patient's status. Schedule calculations need to use both, even if a team is only searching for one
- for other programmes, the API must also receive clinical inputs it does not currently record, such as clinical risk groups for flu and immunosuppression for HPV (human papillomavirus), as these affect a patient’s eligibility for vaccinations

### Using a service's records with a self-contained solution

The service provider keeps their own record store and provides vaccination histories to a shared capability, receiving evaluations and recommendations in return.

There are several ways to package that, each with different trade-offs.

**Python package.** The simplest and fastest integration for a Python service, because the vaccination status engine runs in-process with no separate service to host, communicate with, or monitor. It assumes consumers can use Python, though other languages could be supported at the cost of more maintenance, and each service provider must keep the package up to date.

**Container.** A container is a portable bundle that would include the vaccination status engine and everything it needs to run. It would run alongside the provider's service. The service would send the container a patient and their vaccination history, and receive the status and recommendations back. Containers are compatible with most modern tech stacks, but service providers would need to keep the container up to date.

**Standalone API.** Lets any service that can communicate with external APIs use the capability, regardless of language, and the vaccination status engine used would stay current without services needing to maintain any dependencies. It would mean another service to host, secure, monitor and support, and services would rely on its availability.

**Existing API.** A new endpoint as part of an existing API, for example the FHIR Immunisation API. This has all the benefits of a standalone API, but without another service to host and support. Services would still rely on its availability.

**Reimplementation.** Works in any language, stack or deployment model, with no need to import packages, run containers or make external API calls. It carries a high initial effort, a risk of divergence from the reference vaccination status engine, and service providers would have to keep their vaccination status engine and schedules up to date with the latest Green Book guidance.

## A suggested approach

Having weighed up the options, we think the most promising route is to release the engine, the YAML schedule catalogue and the deduplication approach as one shared Python package.

The Immunisation FHIR API could install the package and use it when handling record deduplication, vaccination schedule and status checks. For example, it would call the engine with the patient's immunisations and then create the required evaluation, linkage or recommendation resources by processing the output of the engine.

Consumers not using the Immunisation FHIR API could install the same package, convert their own records into the engine's input models, and call the same functions directly. This would give them the same schedule, status and deduplication logic without depending on the Immunisation FHIR API.

## Open questions

We're still working through questions including:

- Which teams and systems would benefit most, and how would they want to consume the capability?
- How do we version and communicate changes to the schedule and engine so consumers can stay aligned?
- What assurance would a shared package need, particularly if it is used for clinical decisions?
