---
title: Redesigning the clinic list
description: Making it easy for staff to run a breast screening clinic
date: 2026-12-07
author: Rebecca Cottrell
opengraphImage:
  src: /manage-breast-screening/2026/12/clinic-list-redesign/clinic-overview.png
  alt: Redesigned clinic list showing filter and tabs, with remaining tab selected showing a list of participants
tags:
  - beta
  - prototype
  - breast screening
  - clinics
  - appointments


---

The clinic list is used by reception staff and mammographers to manage participants attending an appointment that day. 

It tells users: 

* who is attending a clinic and when 
* their appointment status (for example, `scheduled`, `checked in`, `in progress`) 

It’s a visual representation of everything going on in the clinic that day, allowing for the smooth running of the clinic. 

The redesigned clinic list needed to better support the tasks associated with running of the clinic. Our previous iteration of the clinic list didn’t allow searching or sorting, and hid some information (for example, it showed special appointment, but not the actual reason for the special appointment). 

The redesign aims to show information more clearly, let staff search, sort and filter, and improve the overall visual design.

![Redesigned clinic list showing filter and tabs, with remaining tab selected showing a list of participants](clinic-overview.png)

## Highlighting information 

### Screening phase 

We now show on the clinic list whether someone is `new` to screening, or if it’s their `final` screening appointment in the programme. This prompts mammographers to support participants better by, for example, explaining what happens in a screening appointment if they’re new, and to provide participants with the right information if it’s their final screening appointment. We also show this on the participant page, appointment page and identity check. 


### Special appointment context

In addition to showing the special appointment tag, we now show the reason for the special appointment:

![Clinic list showing special appointment reason and length of time scheduled](special-appt.png)

By showing the special appointment reason, we help reception staff and mammographers best support participants when attending screening. What we still don't display (yet) is any freetext comment about the special appointment, which we can consider displaying in the future. 
 
By showing the length of time the special appointment is scheduled for, it flags that some appointments will take longer – usually double the length of a standard appointment. 

### NHS number

NHS number is now displayed in a code font with a copy icon, to make it consistent with how we display the NHS number in the screening workflow bar. This helps to create consistency. 

### Replacing link actions with secondary buttons 

Actions are now using a secondary button instead of a link (`start appointment`, `resume appointment`, `claim appointment` use buttons, check in remains a link), which helps make actions on the clinic list clearer and easier to see and use. 
![Start and claim appointment secondary buttons, and a link to check in](buttons.png)


### Searching and filtering 

We’ve added a way to search and filter the clinic list: 

![Filter appointments showing search by name and check boxes for filtering](filter-clinic.png)

Users can search by name or NHS number, filter by special appointment, whether the participant is new to screening, or whether it’s their final appointment in the screening programme. They can also filter appointments by mammographer for in progress and complete appointments. 

### Sorting

We’ve added the [NHS design system sortable table](https://service-manual.nhs.uk/design-system/components/table#sortable-table) columns to allow users to sort by `appointment time`, `check-in time`, and `completion time`. 

This helps staff see when participants checked in to support them working on a first come, first served basis, rather than sticking to strict appointment times, allowing some flexibility in the clinic. 

## Tabs for each stage of the clinic

At the top of the table we have tabs, which adjust the focus of the information; these are inherited from the previous design, with the table adjusted to reflect the different information focus needed for each tab: 

### Remaining

`Remaining` supports reception staff with checking participants in – they’ll need to perform an identity check and check them in. 

![Clinic list with remaining tab selected](remaining.png)

### Checked in
`Checked in` is a list of participants ready for a mammographer to start their appointment. We now also show how long each participant has been waiting since they checked in, which updates live. This is likely to be one of the most useful changes for running the clinic, as it should help mammographers determine who to pick up next. 


![Clinic list with checked in tab selected](checked-in.png)


### In progress
`In progress` shows which participants are in an appointment and which mammographer they’re with. 

![Clinic list with in progress tab selected](in-prog.png)

### Complete 
`Complete` shows appointments with a final appointment status. The `complete` tab numbers appointments in the order they reached a final status, whether `screened`, `attended not screened`, or `stopped` and `rescheduled`. 

We’re experimenting with using badges to display the order appointments were completed in, to match how mammographers show order on paper screening forms. 

![Clinic list with complete tab selected](complete.png)

### All 
`All` shows everything, giving an overview of the entire clinic. 

![Clinic list with all tab selected](all.png)

For more on appointment status labels, you can see [Defining appointment status labels](/manage-breast-screening/2025/02/defining-appointment-status-labels/). 


## Aligning the close clinic page with the clinic list redesign

Last but not least, we’ve also lightly updated the close clinic page to include time, completion number and who completed it, and the close clinic button has moved to a sticky bar at the end of the page, alongside the number of appointments that need a completed status. 

[See our previous design history about this work](/manage-breast-screening/2026/09/closing-a-clinic/).

![Close clinic](close-clinic-iteration.gif)

## Next steps

We need to understand how well the clinic list supports running a clinic and is showing users the right information in the clearest way: 

* Can users easily use the clinic list to find participants using the search and sort?
* Are tags (like `new` and `final`) well understood? 
* Is displaying the special appointment reason sufficient to help staff support participants, or do we need to display further information? 
* Are screening order badges helpful? 

