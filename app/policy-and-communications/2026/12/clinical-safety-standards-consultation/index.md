---
title: Contributing to NHS England’s consultation on clinical safety standards
description: A summary of the opportunities for developing improved safety standards for Health IT Systems
date: 2026-12-18
tags:
  - safety
  - assurance
  - clinical
author:
  - Alistair Ruff
opengraphImage:
  src: /policy-and-communications/2026/12/clinical-safety-standards-consultation/safe-by-design.png
  alt: I responded to DCB 0129 and DCB 0160 consultation sticker
---

Within the NHS, there are clinical safety standards that dictate the approach to managing clinical safety that each organisation who ‘manufactures’ and ‘deploys’ Health IT systems must meet.

Standard [DCB 0129](https://digital.nhs.uk/data-and-information/information-standards/governance/latest-activity/standards-and-collections/dcb0129-clinical-risk-management-its-application-in-the-manufacture-of-health-it-systems) governs the ‘Manufacture of Health IT systems’ and
[DCB 0160](https://digital.nhs.uk/data-and-information/information-standards/governance/latest-activity/standards-and-collections/dcb0160-clinical-risk-management-its-application-in-the-deployment-and-use-of-health-it-systems) governs the ‘Deployment and Use of Health IT Systems’.

In June this year, [NHS England announced a consultation on the standards](https://www.england.nhs.uk/long-read/national-review-of-clinical-risk-management-standardsdcb0129-and-dcb0160-supporting-information/), inviting responses from people working to them and responsible for implementing them within organisations. It closed in September.

## How the standards relate to our work in DPSP

All of the products and services that we design, build, and maintain fall within one or both of these standards. This means that understanding how they apply is essential for teams.

For example, the standards require a Clinical Safety Officer (CSO) who is a registered clinician to approve the hazard log and clinical safety case report for each release and recommends whether it is safe to release, with senior management making the final call. So at minimum we need to make sure each team has access to a CSO who can perform this role.

However a potential risk with these standards is that they become a hurdle to clear just before a release goes live, overseen by a separate team.

Within DPSP we know that meeting the standards is part of our teams work, but we think safety goes beyond meeting this.

Safety is as much a user-centred design and iterative delivery challenge as a documentation one. It cannot be bolted on at the end, it has to be baked into how we work, every single day. Good design, with input from clinical colleagues throughout, helps reduce cognitive load and prevent human error, and ultimately keeps patients safe. Iterative delivery helps minimise risk and builds feedback loops to build a learning approach to safety.

## The opportunities to improve the standards

Because the standards are so relevant to our work, it was important that we contributed to the consultation. This post isn’t an ‘official’ line from the department, instead a summary of the themes that emerged in the process of encouraging people to submit a response.

### Recognising and supporting modern development approaches

The standards were not written with ‘agile’ development approaches in mind. An additional [guidance document on agile development was published in 2012](https://digital.nhs.uk/binaries/content/assets/website-assets/data-and-information/information-standards/standards-and-collections/dcb0129-clinical-risk-management-its-application-in-the-manufacture-of-health-it-systems/npfit-fnt-to-toclnsa-1306.03_crm_agile_development_implementation_guidance_v1.1.pdf), but otherwise little has changed to reflect the significant shift in modern development practices since the standards were first published.

Teams have been working with CSOs within NHS England who are familiar with these approaches to implement the standards in the best way possible, but ultimately are limited by e.g. a lack of differentiation between deployment and release, as [recognised by one of the standards’ authors, Stuart Harrison, in his consultation response](https://ethos.co.im/resource/dcb-0129-dcb-0160-national-review-response/). Modern teams deploy software behind a control such as a feature flag and only release it to users once an agreed level of evidence is met, which makes that control and decision explicit safety measures.

The ability to release continuously is especially important. Not simply for delivery return on investment, but because it allows software to change and improve over time. This means that patient systems can be updated alongside changes to clinical workflow. Clinician feedback can improve a product in days rather than years. Any faults or errors, whether clinical, technical or data protection, can be fixed rapidly. Perhaps above all of those, in the rapidly changing cyber realm, rapid iteration is one of the biggest protections that can be afforded to patients, staff and their data.

Frequent change can itself be a hazard for clinicians if not done well. But the inability to respond quickly to an incident, or fix an error is a bigger risk.

The single most important change that is needed to the standards and the role of the CSO is to support and enable that shift. Improving safety of software is not simply an inspection phase. But a role that needs to exist in modern, multi-disciplinary teams building software. That means involving the CSO earlier and more often, to maximise the value of their judgement.

### Living and continuous documentation

Related is the approach to documenting scope and risk. The implementation guidance for DCB 0129 describes the first Clinical Safety Case Report, at the requirement gathering phase, as there to “demonstrate that all perceivable hazards have been pre-empted and their clinical risk considered”.

User-centred design and agile development practices would instead prioritise identifying and mitigating hazards through the process of designing, building, and testing software in a controlled and safe way. Iterating as risks are identified and designing them out, rather than simply adding mitigations to risks identified at an earlier stage. Wherever possible the deliverables and the recommended implementation of them should reflect an ongoing approach to prioritising safety, rather than a gated milestone approach to checking work.

### Proportional risk management

Standards will always struggle to provide nuance to different contexts, because they apply to so many different scenarios e.g. software being built, tested, and deployed by the same team vs software bought from a supplier. However, there’s an opportunity for the standards to recognise the wide variation of what a ‘Health IT System’ covers, and therefore the difference in associated risks. The guidance says the extent of risk analysis should be commensurate with the release, but the deliverables, process, and guidance are largely the same whatever the risk.

Similarly the standards don’t explicitly acknowledge that iterative delivery (e.g. alpha, private beta, public beta etc) is a viable approach to identifying and mitigating risk. They describe a single delivery to live use, which necessitates a lot more up-front documentation. A limited release isn’t risk free, but limiting scope, users and supervision is a way of controlling risk that a CSO should be able to take into account. Recognising the various stages of lifecycle that a product or service might go through would encourage a wider approach to managing risk through continuous learning, incident management, and iteration.

### Recognising but not duplicating other standards

The consultation asked about how any updated standard should relate to medical devices, incorporate cybersecurity and accessibility requirements. All of these are important to the development of safe systems, but there is a risk of duplicating existing standards or legislation e.g. [The Medical Device Regulations](https://www.legislation.gov.uk/uksi/2002/618/contents), [ISO/IEC 27001](https://www.iso.org/standard/27001), and the [Public Sector Bodies accessibility regulations](https://www.gov.uk/guidance/accessibility-requirements-for-public-sector-websites-and-apps) respectively.

The aim should be to align with and reference these rather than replicate them. Cyber risk and accessibility are clinical risks too, since losing a system can harm patients and a system that works less safely for some groups is a safety issue, so they belong in the clinical safety process, with technical controls left to existing frameworks. Cybersecurity advice in particular is changing day by day, so updated standards should leave space for current guidance.

## We’re not waiting for the new standards to improve how we’re working

Working with experienced, talented and pragmatic clinicians within DPSP means that we’re already able to work in some of the ways that enable what has been described above, by working together on the exact implementation of the standards within DPSP.

For example the standards for clinical assurance require us to maintain a formal Hazard Log and work alongside a registered CSO to build a Clinical Safety Case. Instead of treating this as a separate paperwork exercise often created in a one off hazard workshop, we’re moving to a model where our multi-disciplinary team feeds the hazard assessment and mitigation process on a continuous basis, and our CSO reviews and approves baselined versions of the Hazard Log.

For example, if we discover a new cause for a hazard during a usability testing session, it can be added into the Hazard Log. When we iterate a prototype to fix that issue, that design change becomes our formal “mitigation”. We test that it works and doesn’t introduce a new hazard, and the CSO reviews the residual risk. The more we can align our user-centred design process with clinical risk management, the more our formal assurance becomes a natural byproduct of building a good service.

It would be encouraging to see some of these approaches better reflected in any updated standards, and associated guidance for how they are implemented within organisations. Standards will always be a ‘baseline’ that we should be building on, but standards that more closely align with modern development practices, test and learn ways of working, and complement but don’t duplicate other standards would be welcomed.

And of course, because this is DPSP, we made a sticker for those who contributed to the consultation.

![I responded to DCB 0129 and DCB 0160 consultation sticker](safe-by-design.png)
