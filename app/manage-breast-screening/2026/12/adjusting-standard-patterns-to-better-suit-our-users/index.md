---
title: Adjusting standard patterns to better suit our users
description: We’ve adjusted standard service patterns to better support the needs of users in breast screening
date: 2026-12-18
author: 
  - Rebecca Cottrell
  - Danny Chadburn 
  
opengraphImage:
  src: /manage-breast-screening/2026/12/adjusting-standard-patterns-to-better-suit-our-users/modal.png
  alt: Example of a modal component, showing a check in screen appearing above a dimmed clinic list in the background
tags:
  - beta
  - prototype
  - breast screening
  - appointments
---

We’ve made some improvements to our UI in response to feedback from user research.

## Platform problems

Our users (including reception staff, mammographers and radiologists) perform a lot of repeat actions on NBSS when carrying out screening appointments and reading images. These tasks tend to result in a lot of scrolling and clicking. 

We’re designing a service that’s better suited to their day-to-day needs. Part of that is reducing any ergonomic strain that leads to annoyance, or even injury.

Our starting point for this work is the [NHS Design System](https://service-manual.nhs.uk/design-system). It’s a valuable set of tried and tested components and patterns for putting together an accessible service, however much of it is geared towards public-facing services.

The needs of our users are very different from someone registering with a new GP surgery, completing a passport application or applying for a licence for their pet pig. 

## Creating custom solutions

Complementing the [work being done on the design system to incorporate the needs of staff-facing services](https://digital.nhs.uk/blog/design-matters/2026/one-design-system-is-better-than-2), we’ve made some custom modifications for Rubie.

The default is always to use the robust inbuilt patterns, but there are areas where we can help make things feel faster, more efficient, and to keep repetitive interaction to a minimum. This includes introducing:

* compact styles
* modals 
* a wider layout 
* challenging the “one thing per page” pattern

### Compact styles

White space is a signature aspect of the NHS Design System that works well for accessible web service design.

There are generous margins and spacing, but on an admin tool for internal staff using it day after day, we could do with a more efficient display of information. 

We’ve reduced padding and spacing to make things more information dense for easier viewing.

![The participant information table shown side by side, with a compact and non-compact version](compact-compare.png "The difference between having compact mode turned off (left) and on (right) in our prototype.") 

Because every pixel matters, we’ve made similar efficiencies by using smaller radio buttons and checkboxes across our service.

### Modals 

Modals create an impression of speed by loading forms over the page the user is currently on.

While this isn’t technically any different from taking a user to a new page, it does make completing and saving (or dismissing) a form feel slicker.

If the middle of a 6 minute screening appointment where a mammographer may need to launch various forms (for example to add some previous breast surgery and a current symptom) this feeling of efficiency will be very welcome.

![Example of a modal component, showing a check in screen appearing above a dimmed clinic list in the background](modal.png "A check-in modal appearing above the clinic list, allowing users to quickly access and action the required step.")

### A wider layout 

Our users tend to use desktop computers. Giving them a wider layout means more visible space can be utilised, reducing text wrapping and the need to scroll.

This means we can fit more things in on a page, which is especially useful in areas such as our clinic list which has multiple columns containing useful information about each appointment.

![The Rubie clinic list in a wide-screen format with lots of inforamtion contained in each column](wide-clinic-list.png "Our clinic screen running in full-width mode. Without this, many of the names, dates of birth and tags would wrap to create extra rows.")

### Challenging the “one thing per page” pattern

Anyone who has completed a task on a GOV.UK or NHS service will notice that you tend to be presented with one question at a time, each on a separate page.

* Are you a parent? Yes/No
* Do you have a child under the age of 12? Yes/No
* Do they believe in Santa Claus? Yes/No/Not sure

This is a well established pattern that helps users focus on each question, and different paths to be delivered based on their answer. But it tends to work best for infrequently used services.

Our users want to complete their data entry accurately, but quickly. They want to skip past questions they don’t need to answer and don’t want to repeatedly go through a series of ‘select' and 'continue’ actions to add information.

We’ve decided to present each of our forms on a single page making things easier for users who are using them frequently.

![Our implanted medical device form that appears on a single page, with a single continue action button](one-page-form.png "A selection of questions about a thing grouped on a single page.")

## Next steps

Some of these developments are relatively small adjustments to standard NHS design patterns that we can easily adopt within our live service build.

Others (such as modals) are more substantial changes that will need thorough extra testing for compatibility and accessibility before being built for real. Where we’re able to demonstrate genuine efficiency gains with our prototype, there is a greater justification to put in the efforts required to develop these properly.

Anything we do end up building will be done in collaboration with the core NHS design team so it can be made available for the greater good.

