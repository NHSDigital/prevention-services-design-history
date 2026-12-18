---
title: "From ‘pencil sketches’ to ‘putting oil on canvas’"
description: "Now we had visible data, did it paint a useful picture? Or was it just another thing to do, more to interpret, when the goal was to provide easily recognizable indications of process health?"

date: 2026-12-08
tags:
  - engineering
  - tools
  - metrics
  - dashboards
  - DORA
  - data
  - python
author:
  - Rob Stearn
opengraphImage:
  src: /policy-and-communications/2026/12/engineering-metrics-dpsp-2/DH7.png
  alt: "Later version of the DORA metrics dashboard"
---

This post continues the journey we took building internal tooling to understand engineering health in teams. [You can read the first part here](/policy-and-communications/2026/12/engineering-metrics-dpsp/).

## Moving from concept to actuality

During the latter part of 2025, we began experimenting with ways of presenting engineering information.

Early prototypes explored organisational, group and squad-level views. They combined measurements, visualisations and different approaches to communicating engineering activity. Some of these experiments were more ambitious than the eventual first DORA[^1] dashboard. But they helped us explore what it might mean to turn engineering analysis into something people could navigate and understand.

Select either image to view it full size.

[![The first mock-up in Excel alongside the first web prototype using manually created test data.](DH-overview-1.png "From left to right: the first mock-up created in Excel; and the first web prototype running locally with manually created test data.")](DH-overview-1.png)

[![The prototype using live data alongside the first attempt to use the NHS Design System.](DH-overview-2.png "From left to right: an evolution of the prototype with live data from the metrics service code; and the first attempt to bring the NHS Design System into play.")](DH-overview-2.png)

By January 2026, the work had developed into a more standard DORA dashboard.

The initial implementation used Flask, before moving to Python Dash and in February, the frontend was separated into its own repository.

Separating the frontend from the data collection service was an important architectural decision. It reinforced our ambition to support multiple dashboards and other consumers of the data, while reducing the complexity of developing and operating each component.

The dashboard presented the four DORA measurements and allowed users to explore information for different engineering groups and squads.

![Initial shared version of the dashboard, now running in a prototype internal hosting environment.](DH7.png "The first version of the dashboard shared with teams, in this case a early adopter group of tech leads across the Vaccinations Digital Services programme.")

This marks a transition point. We were no longer simply running analyses and looking at their outputs.

We were building something intended to be used by people who hadn't written the collection code, didn't necessarily understand the underlying data structures and wouldn't have time to investigate every detail themselves. That changed the questions we needed to answer.

* Could people understand what they were looking at?
* Did the measurements actually reflect how their teams worked?
* Could they investigate the information if something looked wrong?
* And, perhaps most importantly, would they trust it enough to use it?

Those questions would become central to the next stage of the work.

### We needed to be wrong quickly

One of the principles that has shaped this work is that we don't want to spend too long trying to anticipate every possible requirement before putting something in front of people.

With such a small team, we couldn't possibly understand every engineering workflow, deployment mechanism, organisational relationship or local working practice across [Digital Prevention Service Portfolio](https://www.digital-prevention-services.nhs.uk) (DPSP). And we didn't want to pretend that we could. We needed the people who actually worked in those environments to tell us what we'd missed. But they couldn't do that if everything remained an internal development exercise.

We had to give them something real to respond to. I've often described our approach this way:

> **We're not afraid of being wrong. We're afraid of not hearing that we're wrong.**

Whilst we weren’t interested in shipping broken software or knowingly presenting misleading information as fact, we knew that moving quickly would mean it was wrong in **some** way.

However, we were prepared to release something incomplete, acknowledge its limitations and invite people to challenge our assumptions. There is a difference between building something that isn't finished and building something that cannot be trusted.

This approach also influenced the architecture. We didn't want to undertake large, disruptive redesigns simply because a theoretically cleaner approach existed. We wanted to make decisions appropriate to the problems we were solving, retain what was useful and change things when the evidence justified it.

**Delivery wasn't just the outcome of our work, it's how we intended to discover what the work needed to become.**

By early 2026, we'd reached an important marker. What had begun as an exploratory collection of notebooks had become a working DORA dashboard, supported by an increasingly capable engineering data collection service. We'd made the transition from investigating what information we could collect to delivering something intended for engineering teams to use.

### We'd built the dashboard. Now we had to earn its place

We now had a product. Something people could explore, question and potentially incorporate into their working lives. And we'd achieved the objective behind our original decision to focus on DORA: we'd delivered something tangible without abandoning the wider potential of the underlying capability.

#### Delivery changed the nature of the challenge

Until this point, most of our problems had been technical. How could we collect the data? How should we structure it? How could we calculate meaningful measurements and present them? Those problems hadn't disappeared, but they were no longer the whole story.
Now we needed engineering teams to engage with what we'd built.

We needed them to trust the information, understand what it meant and believe that using it would benefit them. And we needed to confront a difficult reality; that making engineering activity visible isn't automatically welcomed by the people whose work becomes visible.

Some saw the potential immediately. Others questioned the measurements or worried about how the information might be used.

It would have been easy to be discouraged. It was important for us to remember that these reactions weren't an obstacle to the work, simply the next part of it. We'd started by asking what engineering data could tell us. Then we'd asked how we could make that information useful.

Now we faced a different question:

**How do you build a culture in which engineering teams want to understand, challenge and improve their own delivery?**

It's not about building a better tool. It's about earning the trust that makes the tool worth using.

It is important to highlight at this point the nature of the squads. In the DPSP space, most of our squads are provided by approved suppliers, not permanent staff.

This means we don't have the levers or visibility you might expect. Equally the experiences of the people, and their sense of safety in a team may not be the same we would expect from permanent staff.

After some conversations in groups and with individuals the largest concern that was voiced, based not on the NHS but on experiences out in the wider development community and in the private sector emerged: how was this data going to be used and who by?

This caused us to pause and think. We would have the same concern and we had unconsciously been accommodating it. However we had not been communicating it clearly and outwardly.

## The 'north star' for the dashboard

We first agreed internally on a couple of principles for this tooling:

* The service is first and foremost for engineers to understand the health of their own processes.
* The service will not provide or support comparison of health across teams, squads or services.

Our squads are autonomous, which results in varying goals, working methods, and tools. Although we do have well managed internal guidance on the 'how' of software engineering, there is still a range of options and the types of services and tools differ hugely across the estate.

We started to make sure that everything from README files in the code repository to our language and messaging in conversations was consistent with the principles we had agreed on.

This meant we could start to win over hearts and minds. This process is still ongoing.

## One more thing

Out of this realisation and driven by sharing the dashboard in it's nascent state with engineers, a further consideration emerged.

Autonomy of working methods and requirements affects not just the ability to compare squads, it also affected how we would determine what good looked like.

For instance, consider the cycle-time metric, in short how long does an individual piece of work take to go from inception to delivery?

I could pick an arbitrary number from previous experience and say "3 days". However there are instances where "3 weeks" is equally acceptable, especially in a world where governance is strong in order to protect patient safety.

Looking into that further, how to determine which 'pieces of work' are signal and which are noise?

In the next piece we will explore how the numbers were right until they weren't and how that changed our approach to visualisation.

[^1]: <https://dora.org> More on DORA available here.
