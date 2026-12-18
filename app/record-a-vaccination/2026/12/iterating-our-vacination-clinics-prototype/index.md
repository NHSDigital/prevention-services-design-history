---
title: Iterating our vacination clinics prototype
description: How we iterated our vaccination clinics prototype to help users set default answers and create patients lists in advance, to save time later.
date: 2026-12-18
tags:
  - clinics 
  - patient lists
author:
  - Benjy Stanton
  - Anna Sutton
  - Mark Harnett
---

Following our first round of design and research on [how to reduce repetitive admin when recording vaccinations](/record-a-vaccination/2026/11/reducing-repetitive-admin-when-recording-vaccinations/), we wanted to create another iteration of our clinics prototype to explore these themes in more detail:

- setting default answers that can be reused multiple times
- creating lists of patients in advance
- capturing why a vaccination wasn't given

Our previous research indicated that the new functionality was most useful for users in GP settings who deliver vaccinations to housebound patients and people in care homes. So we decided to focus on that user group.

## Changes to the prototype

### Setting up the clinic

We spent more time exploring the steps needed for users to set up a clinic. This is where we ask users to set default answers for every vaccination and upload their list of patients in advance.

![Set a clinic name or copy an existing clinic](set-name-or-copy-existing.png)

![A blank list of defaults including date, vaccinator and vaccine](set-defaults.png)

![A completed list of defaults including date, vaccinator and vaccine](set-defaults-complete.png)

![A textarea where users can paste a list of users](add-patients.png)

### Clinic overview and patient list

This is the screen that users will use on the day of the clinic. It displays the default answers that have already been set, and it shows the list of patients that need to be vaccinated.

Recording a vaccination from this point will be shorter and less repetitive, because a number of answers have been preset and the patients have been identified.

![A list of vaccination defaults and scheduled patients](clinic-scheduled.png)

![A list of vaccination defaults and completed patients](clinic-completed.png)

### Capturing why a vaccination wasn't given

This action used to be called "Cancel" but following user research we changed it to "Not given". We updated the list of possible options slightly, and showed how this process moves patients from the "Scheduled" list to the "Not given" list.

![A list of reasons why a vaccination was not given](not-given-reason.png)

![A list of vaccination defaults and patients who were note given a vaccination](clinic-not-given.png)

## What's next

We tested this prototype remotely with 6 users. We learnt that users understood the concept and could see how it would save them time, but they also need more options and more control when setting up a clinic.

For our next iteration, we'd like to explore the following:

- allowing users to set multiple vaccinators and multiple vaccine types
- allowing users to set a date range for clinics that might last for several days
- helping users to find specific patients in long lists by adding searching and sorting
- improving how we capture "vaccinations not given" by allowing users to enter free text information about why the vaccination did go ahead
- how we might enable users to create a "mop-up clinic" (a follow-on clinic for patients who weren't vaccinated during the first clinic)
