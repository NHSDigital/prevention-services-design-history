---
title: Creating the MenB vaccine booking service
date: 2026-12-18
tags:
- appointments and booking
- MenB vaccine
description: How we stood up a new NBS journey to support the vaccination of young people against MenB
author: Jo Lumley
---

Earlier this year we were asked to support the roll out of a MenB vaccine for young people.   For the National Booking Service (NBS) this meant creating a new journey, which would allow young people to book their MenB vaccine online.

We were asked to deliver the service in time for a July launch, which gave us a short deadline of around 9 weeks to build, test and clinically assure the new service.

## What we did

We discussed as a team how we could deliver the service quickly, to meet the tight deadline. NBS is built using a basic template, from which we configure things like vaccine types, and differences in journeys centrally.

### Delivering a fast minimum viable product (MVP)

The MenB vaccine is given in 2 doses, which need to be at least 4 weeks apart.

We determined that for MenB we would deliver an MVP journey that would:

- determine eligiblity based on age only
- only allow one person to book at a time
- use content to help users understand that they need 2 doses of MenB, at least 4 weeks apart

### Using validated content and patterns

Due to the short timescale, we did not have time to do any user research for the new service.

The NBS journeys have a common journey template and have been tested by millions of users since the COVID-19 service went live in 2021. We were able to make a low-risk assumption that using the same journey template that we use for COVID-19, flu and RSV would result in a usable service, with minimal UX issues.

The requirements indicated we needed to implement a basic booking journey, without some of our extra features, like [joint bookings](/book-a-vaccination/2025/03/exploring-joint-bookings/), [co-administration](book-a-vaccination/2026/12/rsv-covid-co-administration) of multiple vaccines, or self-referral eligibility.

We mapped out the basic NBS journey, and did a content review to help us understand where we needed to change the content to meet the requirements of the MenB vaccination service.

[![an image of the mapped out MenB journey for MenB release1](menb-journey.png 'Our MenB booking journey, mapped out for release1')](book-a-vaccination/2026/12/creating-the-menb-booking-service/menb-journey.png)

The centrally configured NBS model meant our development team were able to create the MenB journey quickly, and that the journey for changing and cancelling appointments would be included by default. This allowed us to ensure the MenB service had all the most important functionality that our users need.

### Iterating the service

The service needed to go live on 13 July 2026.  We planned quick improvements, including:

 * integration with our eligibility tool, to ensure users book their 2nd doses at least 4 weeks after their 1st dose
 * expanding eligibility to include people under the age of 25 who are starting certain higher education settings this autumn (self-referral)

## Next steps

The [MenB booking service](https://www.nhs.uk/nhs-services/vaccination-and-booking-services/book-a-menb-vaccination-appointment/) went live on 13 July 2026, and the first appointments were on 20 July.

Since the service went live on 13 July, almost 600,000 appointments have been booked.
