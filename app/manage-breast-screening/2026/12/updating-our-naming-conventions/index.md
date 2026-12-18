---
title: Updating our naming conventions
description: We’ve been working with the NHS style guide team to decide how names should be presented across our service
date: 2026-12-18
author: Danny Chadburn
opengraphImage:
  src: /manage-breast-screening/2026/12/updating-our-naming-conventions/names-in-page-heading.png
  alt: A typical appointment page with the participant name as the page heading displaying as lastname (in all capitals), firstname
tags:
  - beta
  - prototype
  - breast screening
  - image reading
---

We’ve been working with the [NHS service manual content team](https://service-manual.nhs.uk/content) to decide how names should be presented across our service.

People play a significant part in our product. There are the participants who have been invited to screening, and the staff handling them (loosely grouped into admins, mammographers and image readers).

We need to make these names clear at every stage, for efficiency and clinical safety reasons.

## Participant names

In most NHS systems, the convention for displaying patient names is:

> [!NOTE]
> LASTNAME, Firstname

This tends to make people easier to find, especially where there are multiple people with the same or similar first names. It's a style inherited from the [NHS Common User Interface standard](https://digital.nhs.uk/data-and-information/information-standards/governance/latest-activity/standards-and-collections/isb-1500-1508-common-user-interface/). This is now retired, but many of the good elements are still retained by various systems. 

We’ve adopted this across most instances of names across our service wherever there are participants referenced in a heading or list.

All screenshots used in this post contain fictional names, NHS numbers and other data.

![A list of appointments in a clinic with participant names displayed as lastname (in all capitals), firstname](names-on-clinic-list.png)

<figure class="nhsuk-image">
  <div style="background: #f2f8fd; padding: 24px; text-align: center;">
    <img
      src="names-in-page-heading.png"
      alt="A typical appointment page with the participant name as the page heading displaying as lastname (in all capitals), firstname"
      style="display: block; width: 320px; max-width: 100%; height: auto; margin: 0 auto;">
  </div>
</figure>

![the header bar that appears throughout an active appointment with the participant name displayed as lastname (in all capitals), firstname](names-on-appointment-header.png)

![An example of a data collection page for a symptom, with the aprticipant name displayed as lastname (in all capitals), firstname](names-in-form-heading.png)

There are a few exceptions to this rule.

When we’re showing the ‘Full name’ in a participant record table, we’re using ‘Firstname Middlename(s) Lastname’. This is to reflect the scenario where a user is checking a participant’s ID and asks for their full name. They will usually say that in order (rather than “Bond, James Bond“) so we’ve made the data reflect the natural response.

This is the only place we use middle names, purely as an extra identity check for when there are two participants with similar names. This would be an improvement on NBSS which does not have the ability to distinguish between first and middle names. These names are currently grouped in a single field when they exist in a participant's record, which means they are always displayed together.

![A table of participant information. There is a row labelled 'Full name' showing the participant's first name, middle name and last name](full-name-in-table.png)

Whenever names are used in prose, we’re using ‘Firstname Lastname’ as the reverse wouldn’t read in a natural way. These are few and far between, but there are some instances where including names within forms humanises the process.

![A question on our previous mammogram form with the participant's name included in the question as firstname lastname](name-in-prose.png)

![A success banner showing the participant's appointment is complete, displaying their name as firstname lastname](name-in-success-banner.png)

### Preferred names

Not everyone goes by the name that’s on their birth certificate. A [study from 2025](https://callmebecausenamesmatter.org/) (conducted in association with various NHS trusts) suggested that around 30% of hospital patients had a preferred name they used instead of their formal first name.

The resulting campaign included [some excellent videos](https://callmebecausenamesmatter.org/video/) which show the importance of getting this right across the health service.

The [Personal Demographics Service](https://digital.nhs.uk/services/personal-demographics-service) (PDS) is used by the NHS as a master record of a person’s name, address, date of birth, contact details, registered GP, nominated pharmacy and NHS number.

The PDS 'name' value can be made up of multiple pieces, and is able to distinguish between someone called Jo with Ann as a middle name, and someone who goes by the name “Jo Ann”.

There are also ways to highlight which part of a name should be used to cover various scenarios, such as:

* Mary Katharine Ball wanting to use her middle name as their first - “Katharine Ball”
* Mary Katharine Ball wanting to use a variation of one of their names (first or middle) as their first name - “Katie Ball“
* Mary Katharine Ball wanting to use her maiden name (Harris) but is going through a divorce, so it’s not her official record name - “Mary Harris“
* a combination of these - Mary Katharine Ball wants to be known as “Katy Harris”

We want to make every breast screening experience as comfortable as possible, so our long term aim is to integrate with the core PDS database. 

That means if someone tells their GP about a preferred name, we would know about that when we next send out their next screening invite. We also hope in future to feed any updated data back to PDS if it’s changed during a screening appointment.

## User’s names

The admins and clinicians involved at various stages of the screening process need to be personally logged in to our sevice whenever they do something related to an appointment or case.

This is for clinical assurance (so there’s an official record of exactly who did what in case it’s ever needed), and also to help others involved so they can ask any questions to the right people.

Generally the teams work in relatively small groups, and know each other by first name. So we’ve made the decision to display all users as:

> [!NOTE]
> Firstname Lastname

In a clinic setting this is used to see the live situation of who’s doing what, as well as recording which mammographers were involved in each appointment for future reference.

![Three active appointments shown in the clinic list each with a different mammographer - names are displayed using firstname lastname](user-names-in-clinic.png)

![A record of which mammographers were involved in a screening appointment with names displayed using firstname lastname](users-names-in-appointment.png)

In image reading, radiologists reviewing cases will be able to see who ran each appointment (in case they have any queries) as well as the opinions of other readers when they’re involved in arbitration.

![A list of image readers who could be involved in an arbitration session, with names displayed using firstname lastname](arbitration-names.png)

![An example of an arbitration outcome page where users can see who gave the intial reads, with names displayed using firstname lastname](readers-names.png)

### Dealing with lengthy lists

The one complication with the current designs is that they’re only usable up to a certain number of colleagues. Once these lists get beyond 8 to 10 people, they’re not so easy to scan through. Some breast screening units with multiple offices and vans may have upwards of 50 mammographers, plus numerous receptionists, office staff and image readers.

We’re looking into various ways to make this easier, including:

* **Role-based rules** - if we know what role each of our users has, we can limit things to only show their name in scenarios where they’re in a position to participate (for example, Assistant Practitioners would not be shown when selecting a mammographer to take images for a participant with breast implants)
* **Autocomplete search** - find people quickly by typing in any part of their name
* **Common colleagues** - if users are always picking from a pool of 3 or 4 people, we could pin these to the top of any selection list
* **Dynamic lists** - if we’re able to know which users are working at each clinic session, we’d be able to populate these lists so users will only see the colleagues they’re working with that day (we’d need to come up with a flexible system in case things change on the day)

## Testing and learning

We aren’t planning to specifically test how we’ve implemented names across our service, but we will be keeping a keen eye on whether there’s any confusion from users in how we’ve implemented things.

Specifically we are interested in:

* Does this make things easy for those running the clinic list
* Does the name appear clearly enough whenever an ID check in required
* Can users easily see who was involved in something whenever they need to
