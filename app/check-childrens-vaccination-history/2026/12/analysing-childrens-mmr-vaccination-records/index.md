---
title: How we analysed children’s MMR vaccination records
description: How we reviewed the vaccination records of a set of almost 60 individual children to build understanding of what vaccination records look like in practice and inform further research and analysis.
date: 2026-12-18
tags:
  - MMR vaccine
  - vaccinations
  - data
---

In our alpha work on a Check children’s vaccination history service we are learning how to collect, reconcile and display vaccination history to clinicians and parents, starting with MMR (and MMRV) vaccinations.

## Analysing patient-level vaccination data

A fundamental piece of this work has been an analysis we did together as a team to review the vaccination records of a set of almost 60 individual children. We did this only with the records of children whose parents had given us consent.

We wanted to do this work to:

- **build understanding:** understand, at the most concrete level possible, what vaccination records look like in practice
- **support research:** identify children with particular characteristics (for example, missing doses, extra doses, late doses) who might be interesting to speak to in parent research
- **inform algorithm design:** inform our work on designing an approach for choosing the best record to represent a set of duplicates
- **identify common patterns:** understand when MMR vaccination records are given and how they are recorded to inform our work on vaccination schedules

## GP + CHIS data

This analysis is being carried out by the Mavis (Manage vaccinations in schools) team. This gives us the benefit of access to parents, clinicians and data through the Mavis product.

As the SAIS (School Age Immunisation Service) teams who use Mavis get data from both GPs and CHIS (Child Health Information Services), it also gives us the ability to compare data from the 2 sources and see to what degree they duplicate or complement each other.

## Informed consent

It is not possible, however, to look at patient data in this way without a legal basis to do so. In order to do this work ethically, we decided that the most robust approach would be to gain consent directly from parents to look at their children’s records.

We contacted a pool of around 1,000 parents who had previously given consent via Mavis to be contacted about future research. We explained the work, who was involved and the safeguards we were putting in place, and asked if they would give permission for us to look at their children’s records.

We had over 100 positive responses, a response rate that we were very happy with given what we were asking, which allowed us to start the research.

## Reviewing records by hand

Before reviewing individual records, we had to prepare the data. This involved:

- **identifying children in Mavis whose parents had consented:** we carefully linked the parental consent responses to records in Mavis using NHS numbers, where provided, and demographic details to ensure we identified the correct records
- **creating a list of children with their current MMR vaccination status** and number of MMR records in order to identify those whose vaccination history may be more interesting to review, for example, those with only one dose or those with several records

We then went through the records of almost 60 of the most interesting patients by hand. We grouped records that followed the expected schedule or had similar patterns, in order to cover a range of scenarios. This involved viewing the MMR vaccination records for a patient side by side, and looking at:

- how many doses they had been given
- whether these doses were valid or invalid according to the relevant schedule
- which clinical data fields (batch number, delivery site, delivery method, etc.) were populated and with what values
- and where records were duplicated between systems:
  - which record appeared to be the original, or at least the best quality
  - the differences in how the records were populated

We also annotated our anonymised version of each child’s record with observations that could then help with follow-up questions and analysis.

## Missing data, movers-in, and model patients

While this review facilitated some aggregate data analysis, it also produced some interesting individual scenarios that add some human context that is often easy to forget when looking at data. These are described below, combined with what we learned about the children and their vaccination history in subsequent user research sessions.

### Patient 1: Mover-in with missing data

This child had no MMR records in Mavis: nothing from CHIS and nothing from a GP in the Immunisation FHIR API. From the point of view of any clinician looking at this child’s data, they have no protection from MMR and will continue to be invited for catch-up vaccinations.

After speaking to the child’s parent however, the story was different:

- the child, now a teenager, moved to the UK 6 years ago
- the parent had them vaccinated for everything they were offered both before moving to the UK and after, including the teenage vaccinations and seasonal flu
- the parent confirmed the child was vaccinated overseas for MMR as a child with 2 doses: one at 12 months and another at 18 months
- however, the parent does not recall the GP asking about vaccination history when they registered, and described feeling ignored, possibly because of the language barrier
- based on the records we see, it appears that the GP did not record any vaccination history

### Patient 2: Model patient

This child had 2 MMR records from a GP practice (with no copies from CHIS). The first of these was given on their first birthday and the second at around 3 years 5 months.

We spoke to the child’s parent, who confirmed the record matches what they remember. This is an example of the most common scenario we saw in the data: children with 2 MMR doses given on schedule.

### Patient 3: Mover-in with extra doses

This child had 6 MMR records in Mavis, covering 3 doses, with one record from a GP and one from CHIS for each dose. There was one recorded early first dose around 9 months, another around 1 year 3 months and another around 4 years 7 months.

It was not possible to tell in the analysis why this early first dose was given, but seeing it in both CHIS and GP data gives additional confidence that it is more than just a recording error.

After speaking to the child’s parent who shared a copy of their physical record, however, we learned:

- the child moved into the UK from another country with a different schedule
- the apparent first dose of MMR was actually a single antigen measles vaccination
- the GP asked for overseas records on arrival and added 3 vaccination records, including mistakenly recording the measles vaccination as MMR
- the child also received a further MMR booster in their home country this summer at age 10, which is not yet on NHS England records, although the parent intends to tell the GP

### Patient 4: Missing data causing confusing invitations

This child had 2 records in Mavis for 2 doses received almost exactly on schedule. However, both of these doses were from CHIS with no corresponding record from GP systems.

After speaking to the child’s parent we learned:

- the 2 doses matched their red book exactly
- the parent had received text messages inviting their child to be caught up for MMR, causing them to doubt their own record and recollection
- the text messages identified the child only by NHS number, not name, so the parent was not sure which of their children the message referred to

This suggests that despite CHIS having a record of these vaccinations, the child is still being invited for catch-ups because the records are not in either GP or NHS England systems.

## Informing further work

This review was very helpful in directly informing:

- which parents we attempted to recruit for user research (some of which is described above)
- what questions we asked parents when we spoke to them
- the team’s understanding of what real MMR vaccination records look like in practice
- which fields are useful indicators of record quality
- how we might start to pick the best record from a set of same-day duplicates

We are also looking at using this small-scale analysis to perform a wider aggregate analysis around patterns in what you might call "schedule adherence": the extent to which patients were vaccinated in line with what the vaccination schedule at the time suggested.
