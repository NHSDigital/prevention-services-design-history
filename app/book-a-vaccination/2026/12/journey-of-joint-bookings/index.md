---
title: The journey of implementing joint bookings
date: 2026-12-18
tags:
- appointments 
- service improvement
- joint bookings
description: How we delivered a large, complex feature in smaller, incremental chunks and enabled the team to keep delivering improvements amongst our other priorities and commitments
author: Jo Lumley
---

In November 2024, we started [exploring enabling joint bookings](/book-a-vaccination/2025/03/exploring-joint-bookings) in NBS (the National Booking Service).

We had initially designed joint bookings to include:

- co-administration of vaccines for 2 people
- potential future expansion to group bookings for up to 5 people 

The new joint bookings functionality was large and complex, and because NBS has set development periods due to our seasonal campaigns, it was difficult to complete such a large piece of development work in one go.

## What we did

We needed to break joint bookings up into chunks so that we could deliver it between our other commitments. The product and UCD team worked together to determine how we could split up the joint bookings design, to deliver it as several, smaller improvements over a longer period.

Because joint bookings has taken around 2 years from design to full implementation, there have been several other changes and improvements to the service during this time. Each time we've released an iteration of joint bookings, the UCD team has reviewed the existing joint bookings design, and made changes where necessary, to make sure it integrates seamlessly into the improved service.

### Single-cohort joint bookings

Our first joint bookings release went live in December 2025, and it contained background functionality that would only allow two people in the same age and eligibility group (cohort) to book at the same time. Because the RSV (Respiratory Syncytial Virus) service only served a single cohort, we released joint bookings on the RSV journey as an initial minimum viable product (MVP).

### Multi-cohort joint bookings

In order to extend joint bookings to our COVID-19 and flu vaccine journeys, we needed to implement multi-cohort joint bookings.  this would enable 2 people from different age or eligibility cohorts to book appointments together.  We released multi-cohort joint bookings in March 2026.

### Joint bookings with co-admin

To enable us to deliver the early iterations of joint bookings, we had removed the ability to book co-admin appointments for 2 people.  The early versions of joint bookings would supress co-admin if users chose to book for 2 people.

![image showing the user journey supressing co-admin for a joint booking, and only offering it to a single booker](jb-no-co-admin.png)

However, we know that co-admin is a useful, time-saving feature, and so we planned to iterate joint bookings again during late 2026, to include co-admin for 1 or 2 people in a joint booking. This involved changing where we offer co-admin, and presenting the offer to the user sooner, so that they could make the choice individually for each person in the joint booking.

![image showing the user journey moving the co-admin upsell forward, and offering it to each person in a joint booking](jb-co-admin.png)

Joint bookings with co-admin was released in December 2026, taking just over 2 years from design to full implementation.

## Next steps

Following the incremental release of joint bookings, we’ve continued to receive positive feedback from users who find the feature useful and time-saving. This has been reflected in both user research and our user satisfaction survey.

We’ve also identified opportunities to offer more flexibility when selecting appointments, such as allowing users to book appointments that aren’t directly next to each other in the diary. This remains a potential future improvement, although other work has been prioritised.

We also explored expanding joint bookings to accommodate up to 5 people. However, we haven’t seen strong enough evidence of user need to prioritise this improvement, so it isn’t currently being progressed.
