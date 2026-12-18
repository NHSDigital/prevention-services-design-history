---

title: "Why we stopped working on a calendar style interface"

author: Joe Julier

date: 2026-12-18

opengraphImage:
  src: /manage-your-appointments/2026/12/something-we-tried-that-did-not-work/month-view-calendar.png
  alt: Redesigned month view for January 2027, shown as a calendar grid. Each weekday with a clinic shows a small progress bar and how full it is, for example '39/90 booked · 43%'. Weekends have no clinics.

tags:

- pharmacies

- appointments

---

In Manage Your Appointments (MYA), users can view and print a list of the day's appointments:

![Manage Your Appointments day view for Friday 18 December 2026. A table lists 4 scheduled appointments. Each one shows the time, the patient's name and NHS number, date of birth, contact details, the vaccination service and a link to cancel. There's a 'Print page' button, links to the previous and next day, and tabs for scheduled and cancelled appointments.](day-view.png)

They also have an overview of clinics and bookings for the week:

![Week view for 14 to 20 December 2026. Each day has its own table showing the clinic time (9:30am to 5pm), the services on offer, how many are booked for each service and how many slots are free.](week-view.png)

And a month view which lets them see further ahead:

![Month view for December 2026, split into weekly tables. Each table lists the services and the number of booked appointments for that week.](month-view.png)

Since last autumn's large-scale vaccination campaign, users have asked for an 'at a glance' view of their availability to help them manage vaccinations alongside their other work. They told us that:
* the current views were sometimes hard to make sense of
* they wanted something similar to Outlook's calendar interface

So, earlier in the Autumn we designed some new screens. 

![Redesigned day view for Thursday 17 December 2026, with Calendar and List tabs. The calendar shows one clinic, 'Adult Flu and COVID clinics' from 9:30am to 5pm with 5-minute slots and 38 of 90 booked. Underneath is a vertical timeline from 9am to 5pm. Each booked appointment is a thin bar labelled with a time and a name, and in busy periods the bars stack closely together.](day-view-calendar.png)

![Redesigned week view for 14 to 20 December 2026, laid out as a time grid with a column for each day from Monday to Sunday. Shaded blocks show when clinics are running. Monday to Friday each have a long block from morning to late afternoon, with today (Friday 18) highlighted, and Saturday has a shorter block. The blocks don't show any booking numbers. There's a link to view the week as a list.](week-view-calendar.png)

![Redesigned month view for January 2027, shown as a calendar grid. Each weekday with a clinic shows a small progress bar and how full it is, for example '39/90 booked · 43%'. Weekends have no clinics.](month-view-calendar.png)

These screens were meant to help with the following user needs:
* see how appointments are distributed throughout the day so I know when I can take a break or catch up on something else
* check the pattern of clinics I've set up across the week so I get people coming in at the times that work for us
* spot days that are going to be really busy so I can adjust my plans or arrange for extra staff to come and help
* see how clinics are filling up so that I have a feel for how we're doing compared to the previous year

## What happened when we tested the designs with users

We were excited about these potential changes but the response when we tested the designs was lukewarm.

For the day view, the loss of detail about each appointment in favour of a view that showed how they were distributed did not work. Immediate access to the appointment details is the primary need, while seeing gaps was not actually so important. This was due to the unpredictable footfall in pharmacies and the other work, and appointments not shown in MYA. Essentially what looks like an opportunity for a break in MYA, is unlikely to be one in reality.

For the week view we found that having a complex weekly pattern of clinics, each with different appointment types, is even less common than we thought. If you're just running a generic vaccination clinic every day from 9.30am till 5pm, a week view that shows your clinics does not tell you anything new. 

The month view was probably the most successful of the 3 new screens, but seeing the month ahead is only useful if you're actively managing one-off clinics or locum staffing. If you have a fixed number of consultation rooms or vaccinators, as many of our users do, it's nice to know, but there's little you can practically do with the information.

## How did we end up working on the wrong thing? 

With the benefit of hindsight it's easy to see we focused on the wrong thing. We should have been working on helping staff:
* add breaks to clinics
* book appointments for the public

These are core needs we're still to meet, so how did we end up jumping ahead to something that should probably come later? 

On reflection I think we could have engaged more deeply with all the evidence we have about our users and their needs. When you're working on a service with many thousands of users there are a lot of useful things you can do, all with some evidence attached. I should have paused for longer and really considered whether this was the most important thing to work on next.

I also think we were swayed by our own excitement at the prospect of designing a calendar-style interface and turning a relatively pedestrian set of tables into something altogether more shiny. So the experience is another helpful reminder to keep a healthy disinterest in your solutions, and foster the love you have for understanding the problem.

## What we're doing instead

Our research reinforced that users depend on the current week and month views to check they have enough vaccines in the fridge. It also brought home just how much manual adding up they were having to do to answer the question 'How many vaccines do I need for my upcoming appointments?'.

So alongside designing a way to add breaks and appointments, we've been exploring a simpler, quicker way for users to check they have enough vaccines for their bookings.

![A new 'Check you have enough vaccines' page. It asks for a start date and an end date so users can see how many vaccines they need for appointments booked between those dates. The example shows 18 to 24 December 2026.](check-vaccine-1.png)

![Results page headed 'Vaccines needed from Friday 18 December to Thursday 24 December'. It says there are 11 booked appointments and 102 available, and warns that more vaccines may be needed if more are booked. A table shows the vaccines needed for each type and the appointments behind each number.](check-vaccine-2.png)

There's a bit more work to do on this, but in our recent research, participants were refreshingly excited about the potential change. 

We'll come back to the day, week and month views. For now, adding breaks and appointments matters more to our users and is where we can offer them the most value.