---
title: "What is a service, anyway?"
description: "How a question about engineering ownership led us to rethink our source of truth."

date: 2026-12-17
tags:
  - engineering
  - tools
  - metrics
  - dashboard
  - DORA
  - data
  - python
author:
  - Rob Stearn
  - Lee Odiam
---

This post continues the journey we took building internal tooling to understand engineering health in teams. [You can read the first part here](/policy-and-communications/2026/12/engineering-metrics-dpsp/) and [the second part here](/policy-and-communications/2026/12/engineering-metrics-dpsp-2/).

## What is a service?

An easy question. Until, of course, you try to answer it.

Is a service defined by the squad/team responsible for it? Or is it defined by the repositories containing its code? How about the applications running in production? The work management projects tracking its development? Maybe the organisation accountable for its operation?

The inconvenient truth is often some combination of these things, which also changes based on your need. A service might be supported by several squads.

A squad might work across multiple services. Repositories might contribute to more than one service, and deployments don't necessarily map neatly to either.

Organisational ownership maps on another set of relationships. These aren't always tidy one-to-one connections, nor even one-to-many; they manifest as many-to-many links.

That's a problem when you're building an engineering measurement platform. We needed to decide not just what we were actually measuring, how to associate engineering activity with the services it supported, and where the information describing those relationships should come from.

We also had to consider the audience and how they would consume it best.

**The first answer was Jira.**

## Jira seemed like a reasonable answer

When the data collection capability was begun, it was understood that we wanted to understand engineering delivery around operational services. A repository might contain the code for part of a service, but the repository itself wasn't necessarily what we wanted to measure, there are other tools for that already. 

Equally, a team might work on several services, making the team an imperfect representation of any one of them. The many-to-many puzzle.

Looking for something reasonably stable around which to organise the information, Jira projects seemed like a sensible starting point.

They are already widely used to organise and track work, and they offer a reference around which we could associate repositories, engineering activity and other information.

We knew this wasn't a perfect representation of the world. A Jira project isn't clean map to an operational service. But we had a working assumption, a practical way forward and a growing collection of engineering information to organise. The important this was to decide in order to move forward.

**We didn't need to solve the entire problem of engineering ownership before we could start measuring engineering delivery.** So we built around numeric Jira project IDs.

The December 2025 configuration shows just how literal that organising choice was. Squads sat in hard-coded, programme-specific lists, with a Jira project ID and name acting as the anchor; repository and infrastructure associations were attached to the same record.

```toml
# DESIGN HISTORY: anonymised, shortened December 2025 pattern
[[programme_projects]]               # hard-coded programme names
id = "10001"                         # Jira project ID: organising anchor
name = "Squad A"                     # Locally maintained display name
github_organisation = "ExampleOrg"
github_repositories = [              # Manually maintained associations
  "ExampleOrg/service-a-api",
  "ExampleOrg/service-a-infrastructure",
]
```

> Figure 1. A shortened representation of the original Jira-centred configuration. The programme grouping, numeric Jira ID and attached repository list reflect the historical structure. Identifiers and repository names are fictional; the explanatory comments are new.

## Considering the consumer

As the work moved on from exploratory analysis into a product, another question became increasingly important, namely **the audience were we actually building this for**.

We'd already begun to refine the primary audience for the dashboard to be engineering squads and their technical leads, rather than simply providing another reporting capability for Product or Delivery.

We wanted engineers to understand their own delivery systems, investigate problems and use the information to support improvement.

Jira projects were familiar and useful, but they weren't necessarily the most natural way for engineering squads to view themselves and their responsibilities.

Repositories and engineering ownership offered a different perspective, closer to how squads understood the systems they developed and maintained. This didn't mean abandoning the idea of measuring operational services, much data is still only in Jira.

It meant recognising that the thing we wanted to understand and the people who needed to understand it weren't necessarily represented by the same organisational structure.

The original Jira-centred approach had helped us get started. But the more clearly we understood our audience, the more reason we had to reconsider it.

## A universal problem

We are not the only people asking these questions. From early in the project's development, we'd been interested in the possibility of integrating our work with wider NHS England engineering tooling and dashboards.

We didn't want to create an isolated capability in our programme, if we could complemented existing tooling across NHS England.

Through our bridges with Engineering Technical Authority, a recommendation emerged.

**Why not consider using the same established engineering metadata that the wider tooling already relied upon?**

This made a lot of sense. As we intended to integrate over time this will save work later. We were equally keen to avoid defining yet another standard that aims to encompass all the existing ones but merely adds to the total.

So far this helped us as the creators, but did it also carry through that it helped our consumers?

So we asked them. We discussed what truth meant for them in terms of the organisation.

One positive aspect we unearthed is that the contents of the engineering metadata is able to be defined by the squads themselves as it's stored and version controlled in Github; making it effectively a self-service source that we don't have to manage.

So several arguments end up reinforcing. We wanted to align with wider engineering capabilities. We'd already concluded that our primary audience was engineering rather than Product or Delivery. And we preferred to reference established information wherever possible rather than maintain another manually entered interpretation of it.

**The opportunity wasn't simply to replace Jira with something else. It was to make our architectural model better reflect both our users and the wider engineering environment.**

Taken together, those considerations convinced us to change direction; we would move towards the existing engineering metadata structure as our foundation.

## The problem with starting again

Whilst we were focused on DPSP and it's programmes and squads, we knew we'd need to able to handle the entirety of the NHS England estate at some point.

We'd already built a considerable amount of configuration. Our original Jira-centred model hadn't remained a simple list of project identifiers. As we'd connected more teams and systems, we'd added information about repos, infrastructure, deployment and organisational relationships a needed interpret engineering activity.

Much of that came from established systems however a non-trivial amount did not. We'd spent time identifying relationships, reconciling different names and working out how particular engineering environments fitted together. For each rough edge we had to determine if a change to the model or a change to the organisation was the best remedy.

Our first choice of approach was to look at bringing the established engineering metadata directly into our service. We could rebuild the config from the ground up, simplify the service and, since we were not in any way 'live' it would have minimal effect. However it did beg the question **what happens to everything we've already added that the external source doesn't know about?**

If we regenerated our configuration from the **foundational** information each time the service ran, we risked losing relationships and settings we'd already manually added. And those additions weren't simply mistakes or unnecessary duplication. They represented information that the foundational source either didn't contain or wasn't intended to contain.

We would have adopted a more authoritative foundation and simultaneously made our operational model less useful.

## The importance of decorated truth

We coined the term **decorations**, or **decorated truth** for this additional data. The terminology helped us distinguish between information we could obtain from an established authoritative source and the additional context we needed.

For example, an established engineering source might provide information about repositories and their ownership. But we might still need to associate those repositories with Jira projects, infrastructure arrangements, deployment mechanisms or other operational information. Even something as apparently straightforward as a squad name could require interpretation.

Different systems might use different names for the same team, or organise their information around different boundaries.

We couldn't necessarily recover those relationships automatically. Neither did we want (or had the remit) to force every system to adopt identical structures simply to make our config easier.

> [!NOTE]
> **Foundational truth** is information maintained by an established authoritative source.
>
> **Decorated truth** is the additional context needed to make that information useful for a particular purpose, where an established source doesn't provide it.
>
> The **generated operational model** combines those things into a representation that a service can actually use.

The June 2026 configuration shows that distinction in practice. The project catalogue was flattened, and ownership information from established engineering metadata appeared alongside locally maintained Jira and metric settings. This was a mixed transition: enriched existing entries, retained manual entries and newly discovered services awaiting enrichment lived together.

```toml
# DESIGN HISTORY: anonymised, shortened June 2026 pattern
[[projects]]                           # DECORATION: legacy hard coded programme
id = "10002"                           # DECORATION: Jira association
name = "Squad A"                       # DECORATION: local display name
dora_enabled = true                    # DECORATION: DORA inclusion choice
github_repositories = [                # FOUNDATIONAL: derived ownership
  "ExampleOrg/service-a-api",
  "ExampleOrg/service-a-infrastructure",
]
repo_assignment_source = "eng-meta-data"  # Provenance of ownership
repo_meta_group = "Programme A"         # FOUNDATIONAL: derived programme name
repo_meta_service = "Service A"         # FOUNDATIONAL: derived squad name

[[projects]]
id = "TODO_JIRA_ID"                  # DECORATION still to establish
dora_enabled = false
repo_assignment_source = "eng-meta-data"
repo_meta_group = "Programme B"
repo_meta_service = "Service B"
onboarding_status = "needs_manual_enrichment"
```

> Figure 2. The two entries illustrate coexistence, not a completed migration. The first combines metadata-derived ownership with locally maintained configuration. The second has been discovered but still needs human enrichment. The `TODO_JIRA_ID` and `needs_manual_enrichment` patterns are historical; all identifying values are anonymised. These extracts are deliberately shortened and annotated for publication.

We also elected to separate the synchronisation of the foundational information from running the actual service. This allowed us to inspect changes and preserve existing decorations.

The resulting configuration was authoritative for how our service operates, but it wasn't intended to become another authoritative definition of engineering ownership across NHS England.

## Choosing not to rebuild

Before moving into a more production-ready environment, we meant to preserve the existing configuration, generate a fresh model from the established engineering metadata and then carefully reapply the additional information we'd accumulated. 

It would be an opportunity to clean things up. That wholesale rebuild never happened though.

Not because we'd forgotten about it or decided the existing configuration was good enough; instead we made a conscious choice to continue improving the model incrementally.

As we worked, we were tweaking the configuration, correcting relationships, improving the way information was represented and trying to document the knowledge we'd already accumulated. 

The structure became progressively cleaner without us having to stop delivery and replace everything at once.

It's tempting to clean the stables as it feels, logically, like the easiest way forward. It's worth taking a moment to think about being more pragmatic.

A December 2026 development snapshot shows how far that evolution went. Jira project as a definition of a squad, moved to a stable squad identifier and keeps Jira associations in a separate mapping. Repository membership and other integrations have their own mappings too. That separation makes the different kinds of relationship visible rather than hiding them inside one overloaded record.

```toml
# DESIGN HISTORY: anonymised, shortened December 2026 development pattern
# Squad catalogue
[squads.squad_a]
name = "Team A"
group = "Programme A"
repo_meta_path = "<established-team-reference>" # FOUNDATIONAL reference
products = ["product-a"]                  # Separate reference relationship

# Separate Jira integration mapping, keyed by the same squad ID
# (shown together here for illustration; originally separate files)
squad_a = { project_ids = [10002], board_ids = [] } # DECORATION

# Separate generated repository mapping
[squads.squad_a]
repositories = ["ExampleOrg/service-a-api"] # FOUNDATIONAL-derived
```

> Figure 3. An explanatory composite of three separate configuration fragments, **not** a single valid TOML file. The stable squad ID links the catalogue and integration mappings. The exact metadata path and infrastructure locators are intentionally omitted. The source snapshot was found on a locally tracked development branch; it is not independent evidence of what was deployed in production.

To be clear: This wasn't an abandoned migration or an accidental accumulation of technical debt. It was a conscious decision preferring continued delivery and learning over a disruptive reset.

By the time we moved towards production, we'd already achieved substantial improvements through that iterative process. There were still limitations, and there still are, but the original plan to discard and reconstruct the configuration was no longer the only sensible route forward.

Our stance has been

> **We prefer compatibility to rigid consistency.**

Different engineering systems don't need identical models of the world. They need to understand enough about one another to work together meaningfully.

## Conclusion - we didn't need another source of truth

The temptation when measuring engineering capability is to create a definitive model of the world it operates in. Before long, you've created another brittle source of truth.

And now someone has to maintain it, reconcile it with the other sources, and decide which version is correct when they disagree.

And when they leave who inherits it?

And whither autonomy in teams? Do we push conformance for conformance sake? How does that work in a multi-programme, multi-supplier environment like ours?

We don't seek to be authoritative. We seek to be truthful and responsive to change. Using existing foundational sources and adding decorating sources produced a generated source of truth that we benefit from but don't own, that the consumer can directly affect to maintain accuracy.

**A generated model can be authoritative for its own operation without becoming authoritative for the information from which it was derived.**

The alternative is an ever-growing collection of systems, each maintaining its own supposedly definitive interpretation of the same engineering landscape.

Every new system then introduces another set of relationships to maintain, another place where information can become outdated and another integration problem to solve.

**We shouldn't need to invent another organisational standard every time we build a system that needs to understand the organisation.**

That does not mean that a single system must contain **every** fact or that all consumers must use identical structures.

It means being clear about:

-  Which information is authoritative
-  Where additional context belongs
-  What responsibilities a generated model should, and shouldn't, assume.

For us, this distinction emerged from a practical architectural decision.

## So, what is a service?

We started by asking what defined a service. In our case, Jira gave us a workable first approximation.

The established engineering metadata offered a better foundation for our audience and our wider integration ambitions.

The configuration we'd accumulated reminded us that no single source contained everything we needed.

We haven't finished answering that original question.

Services, squads, repositories, deployment mechanisms and organisational ownership still form relationships that don't always fit neatly into a hierarchy. We're continuing to explore how those relationships should be represented, looking at graph theory as the next sensible step.

But this architectural pivot taught us something important. **We don't need to own every definition to make good use of it.**

Sometimes the most valuable architectural decision is standing on the shoulders of existing giants and doing less work yourself.
