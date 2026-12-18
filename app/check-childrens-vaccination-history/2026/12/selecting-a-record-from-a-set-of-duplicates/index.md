---
title: Selecting a record from a set of duplicates
description: How we asked child health immunisation service (CHIS) staff to choose between real duplicate MMR records, and used their choices to find a simple, explainable rule for choosing which record to promote.
date: 2026-12-18
tags:
  - MMR vaccine
---

In our July design history [Using clinical judgement to improve vaccination record deduplication](/check-childrens-vaccination-history/2026/07/using-clinical-judgement-to-improve-vaccination-record-deduplication/), we set out why it would be useful to ask clinical users to pick the best record from sets of duplicates, and to use their choices to test different ways of picking a record automatically.

This post describes what we did, what we found, and [the algorithm we recommend](#what-we-recommend).

## What we mean by a duplicate

For this analysis, a duplicate is defined as several vaccination records that share the same:

- patient
- programme
- date of vaccination

We’re only handling same-day duplicates. In the language of our [working definitions for duplicate vaccination records](/check-childrens-vaccination-history/2026/03/defining-duplicate-vaccination-records/), these are simple duplicates: they agree on enough details that they can only plausibly describe 1 vaccination event.

## Why duplicates are a problem

Duplicates are confusing for both clinicians and parents. In our research with parents, records that looked like errors or duplicates were not immediately recognised as duplication.

Duplicates also make it harder to reliably compute a patient’s vaccination status.

As we showed in our [earlier analysis of MMR records in Mavis](/check-childrens-vaccination-history/2026/07/using-clinical-judgement-to-improve-vaccination-record-deduplication/#awash-with-duplicates), duplicates are very common, and same-day duplicates account for most of them.

## Why not merge duplicates?

An obvious solution is to merge a set of duplicates into a single record, taking the best value for each field from across the set. We decided against this for several reasons:

- medical records can be seen as a mode of communication between the clinician who recorded the event and the clinician viewing the event now - merging could be perceived as corrupting that communication
- provenance gets messy, as a merged record no longer comes from any one system or person
- it isn’t supported by the [FHIR](https://fhir.hl7.org/) standard, which is the modern standard for sharing clinical data
- records often have conflicting information in some fields, resulting in no single ‘best’ value to take

To understand how records in a set differ, we compared each field across 450 sets of duplicates.

![A stacked bar chart showing, for each field, how many of 450 duplicate sets have values that are present and identical, present but different, some present and some missing, or all missing.](./field-differences.png '**Figure 1:** How fields differ between records in the same set of duplicates')

Some fields, such as the batch number, are usually the same across a set. Others, such as the SNOMED procedure code and performed ODS code, often have conflicting values. These make merging records difficult.

This means the best approach is to select a single record from each set of duplicates.

## Collecting data

To check that any automated way of picking a record agrees with human judgement, we needed a dataset of duplicate sets. For each set of duplicates, a person familiar with data quality indicated which record they would consider the most reliable.

We initially planned to collect this data by asking school age immunisation service (SAIS) users to vote on real duplicates in the Mavis interface. This was convenient because the real vaccination records already existed in the Mavis database, and the SAIS users already had permission to view them.

![The Mavis interface showing 3 duplicate MMR records side by side, with differences highlighted, and an option to choose the preferred record.](./mavis-duplicate-review.png '**Figure 2:** The design we tested for choosing a preferred record in Mavis')

However, we found in user research that this was confusing and counterintuitive for clinical staff on the ground. They weren’t in a ‘data quality’ mindset, and choosing between records didn’t feel relevant to their work. As one put it:

> Oh Ben, you’re overthinking this, we’re just happy if the child has had a dose.

### Our approach

Instead, we showed real, anonymised MMR records to CHIS staff from 8 areas, and to our own team, in the form of an Excel spreadsheet. CHIS staff spend much of their time handling and maintaining vaccination records, so choosing between records is part of their everyday work.

For each set of duplicates, reviewers picked the record they would keep, indicated how confident they were, and could add a comment explaining their choice.

![An Excel spreadsheet showing the fields of 2 duplicate records side by side, with the chosen record highlighted, and a list of each set’s choice, confidence and comment.](./spreadsheet-review.png '**Figure 3:** The spreadsheet reviewers used to choose between duplicate records')

We collected 2 datasets:

- 450 sets, each reviewed once, to test algorithms
- 50 sets, each reviewed by 6 people, to see how much reviewers agree with each other

## How consistent are the reviews?

Before using the reviewers’ choices to test algorithms, we needed to know how much we could trust them. So we gave the same 50 sets to 6 different reviewers and compared their choices.

![A bar chart showing, for each of 6 reviewers, how often another reviewer picked the same record, from 77% to 90%, with a line marking 86% overall.](./reviewer-agreement.png '**Figure 4:** How often another reviewer picked the same record, on 50 shared sets')

When we take any 2 reviewers, they pick the same record 86% of the time. This 14% discrepancy could be due to genuine differences in opinion on very similar records, or simply a mistyped response.

An algorithm is compared with a single reviewer’s choice, and that reviewer would only agree with another person 86% of the time. So even the best algorithm can’t expect to agree with reviewers much more than 86% of the time on this dataset.

## 3 kinds of algorithm

We tested 3 different approaches for picking a record from a set.

**A single rule.** Pick the record that meets 1 rule. For example, pick the record that has a batch number, or the record that was entered into a system soonest after the vaccination was given. In many cases, this leads to a tie.

**A cascade of tie-breaks.** Apply single rules in order, with each rule only breaking the ties left by the ones before it.

**A points score.** Award points for each ‘factor’, and pick the record with the most points. For example, 1 point for having a batch number plus 3 points for being recorded soonest gives 4 points.

For each algorithm and each set, there are 4 possible outcomes. The algorithm either:

- picked 1 record, agreeing with the reviewer
- resulted in a tie that included the reviewer’s choice
- resulted in a tie that didn’t include the reviewer’s choice
- picked 1 record, disagreeing with the reviewer

### Best single rule

![A stacked bar chart comparing 17 single rules on 450 sets. Recorded soonest agrees with the reviewer in 86% of sets, and most complete record in 77%.](./single-rules.png '**Figure 5:** How often each single rule picked the reviewer’s preferred record')

The best single rule is to pick the record that was recorded soonest after the vaccination. On its own, it picks the same record as the reviewer in 86% of sets, about as often as 2 reviewers agree with each other. It rarely results in a tie.

The second best is to pick the most complete record: the record with values for the most fields. This agrees with the reviewer in 77% of sets, but more often results in a tie.

Vaccination records have a field which indicates whether the system sending the record is the primary source of the record. Existing production systems already use the primary source field to choose between records. This only agrees with the reviewer in 63% of sets, and results in a tie in another 25%.

### Best cascading tie-break

We exhaustively tested every cascade of up to 4 steps: 61,489 cascades in all.

![A stacked bar chart of the top 10 two-step cascades, all of which agree with the reviewer in between 86.2% and 86.9% of sets. Recorded soonest followed by most complete record is highlighted.](./cascades.png '**Figure 6:** The top 10 two-step cascades')

The top 10 two-step cascades score almost identically, between 86.2% and 86.9%. The differences between them are a handful of sets; not enough to be statistically significant.

Because the cascades in this shortlist essentially score identically, we selected the cascade which we think will generalise best to records we haven’t seen: **recorded soonest, then most complete record**. We chose this because both of these indicators are likely to continue to indicate accurate records, even if the dataset drastically changes shape. This means that they’re very likely to work out of the box for unseen datasets such as Td/IPV records or even adult vaccination programmes.

### Points score

To find the best possible weights for each factor, we used regression. We provided all the single rules as factors to be weighted together, and let the regression model choose the weights that best matched the reviewers’ choices.

It consistently chose the same 2 factors:

| Factor               | Weight |
| -------------------- | ------ |
| Recorded sooner      | 3     |
| More complete record | 2      |

These are the same 2 rules as the best cascade. The points score corroborates the other approaches, as well as what we heard qualitatively from CHIS staff during user research.

The chosen weights (3 and 2) are ‘magic numbers’, which were chosen using only a limited set of MMR records. That may make this algorithm fragile on an unseen dataset which may be a different shape; for example with a different number of fields populated.

### How do the algorithms compare?

![A stacked bar chart comparing 4 algorithms on 450 sets. Recorded soonest then most complete record agrees with the reviewer in 86.7% of sets, recorded soonest in 86.0%, the points score in 86.8% and primary source in 62.9%.](./algorithm-comparison.png '**Figure 7:** The best algorithms compared with the primary source rule')

The 3 best algorithms agree with the reviewer in 86% to 87% of sets, roughly [as often as 2 reviewers agree with each other](#how-consistent-are-the-reviews).

### Against more reliable votes?

In an ideal world, a committee would vote on every set, smoothing out the mistakes or close calls of any one reviewer. We simulated this using our other dataset: 50 sets that 6 people reviewed. For each set, we compared the algorithms with the record which the majority of reviewers picked.

![A stacked bar chart comparing 4 algorithms against the majority vote on 49 sets. Recorded soonest then most complete record agrees with the majority in 100% of sets, recorded soonest and the points score in 98%, and primary source in 65%.](./algorithm-comparison-majority.png '**Figure 8:** The best algorithms compared with the majority of reviewers, on 49 sets')

Against the majority, our recommended algorithm picked the same record in 100% of cases. This is an extremely strong indicator that the algorithm aligns with human opinions.

## What we recommend

> [!NOTE]
> **Use the record that was entered soonest after the vaccination. If there’s a tie, use the most complete record.**

We recommend this for several reasons:

- both steps are easy to explain and check
- it’s likely to stay robust for other programmes, such as Td/IPV or even adult programmes
- it very rarely ties
- it aligns closely with human reviewers
- it matches what we heard in user research with CHIS staff
