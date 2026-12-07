---
title: We had plenty of data. What we needed was a product, part 1
description: How an exploration of engineering health became the DORA dashboard for Digital Prevention Services.
date: 2025-12-07
tags:
  - engineering
  - tools
  - metrics
  - dashboard
  - DORA
  - data
  - jupyter notebooks
  - python
author:
  - Rob Stearn
---

## It started with curiosity

In late 2024, a small engineering initiative within NHS England's Digital Prevention Services (DPSP) began exploring what we could learn from the information already sitting in our development tools.
GitHub and Jira contain an enormous amount of information about how engineering work happens: Issues, pull requests, tickets and deployment data.

All of that activity leaves traces much like an ECG or a scan of a patient would.
The question the initiators of the work wanted to answer was what those traces could tell us about the beating heart of our digital services.

The original work consisted of a collection of [Jupyter notebooks][1] that extracted and analyzed this information.

These notebooks output CSV files, Markdown reports and visualizations showing, for example, when deployments happened, where work spent its time and how activity moved through engineering workflows.

You can imagine there was no shortage of interesting things to look into, to begin to understand how engineering work flowed through our systems.
And because the data was already there, each new question suggested another analysis we could build.

**The collection capability was growing, but we hadn't yet established what we wanted people to do with it.**

At this stage, the people developing the tooling were also its principal users. They knew what the data meant, understood its limitations and could investigate whatever interested them. That was perfectly reasonable for exploratory work. It was less useful as the foundation for a product that other engineers might want to use.

What interested us wasn't simply what we could measure. It was whether we could turn that information into something that helped engineering teams understand and improve their work.

## The problem wasn't a lack of data

As the work developed through 2025 we began thinking about how it could become something more substantial.
The notebooks were evolving into Python scripts, making it easier to run the collection remotely and collaborate on its development. We were also expanding the range of information being collected. But a question was becoming increasingly difficult to ignore.

**Who was all this information actually for?**

We could keep collecting more data. We could build more reports, add more integrations and produce increasingly sophisticated analyses.
There was certainly enough material to keep us occupied, but collecting information isn't the same as making it useful. Within Digital Prevention Services Portfolio (henceforth DPSP), teams had plenty of ways to describe **what** they were delivering.
They had much less accessible information about **how** their delivery systems and infrastructure were behaving. How long did work take to move through a team? How frequently were changes reaching production? How reliably were those changes being delivered?
And, perhaps more importantly, were those things getting better or worse? We wanted engineering teams to have the evidence to answer those questions themselves.
Not simply to produce another set of reports for leadership, but to give engineers information they could use to understand their own work, discuss problems, and make the case for improvement.

That was a different ambition from building an increasingly capable collection tool. It meant we needed to stop thinking primarily about what data we could extract and start thinking about what people would find useful.

### We would start with something engineering relevant: [DORA metrics][2]

DORA gave us a recognised starting point for understanding software delivery through four measures:

* Deployment frequency
* Lead time for changes
* Change failure rate
* Time to restore service

These weren't the only things we could measure, or really the only things that mattered.
However they provided a coherent, industry acknowledged starting point, and we already had much of the underlying data needed to support them. That made DORA a practical first deliverable. The thinking was straightforward...

Let's build something useful.
Let's put it in front of engineering teams.
Let's see whether it helps them understand their delivery systems. Then we can ask what else they need.

**We weren't reducing the ambition of the underlying platform. We were reducing the scope of the first thing we needed to deliver.**

The wider collection capability could continue to evolve, however it now had a concrete purpose against which we could test its usefulness.

## The bigger opportunity

The decision to focus on DORA wasn't made in isolation. NHS England's Engineering Technical Authority (ETA) is also interested in making engineering delivery metrics available through its wider engineering dashboards. Previous attempts had explored this area, but an enduring capability had not yet been established.
We saw an opportunity. Rather than developing a DPSP-specific dashboard that might eventually compete with other engineering reporting initiatives, we could build something that complemented the bigger ambition.
If we could demonstrate a useful DORA capability within DPSP, it might eventually become part of the broader NHS England engineering ‘health service’.

## Coming next: Painting a clear picture

This is the next in a series of design histories exploring how a software engineering health service evolved, the decisions we made along the way, and what we learned when those decisions met the realities of engineering delivery.

Now we had visible data, did it paint a useful picture? Or was it just another thing to do, more to interpret, when the goal was to provide easily recognizable indications of process health?

[1]: <https://en.wikipedia.org/wiki/Hobbit#Lifestyle>  "Jupyter notebooks are a way of writing queries in data in Python. They can also contain visualisation of results. They are self contained ‘books’ that can be stored edited and reused. They are great for single purpose problem solving and often form the basis of larger and more complex queries."
[2]: <https://dora.dev/> "More details on DORA."
