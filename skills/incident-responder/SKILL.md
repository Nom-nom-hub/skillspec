---
name: incident-responder
description: Incident handling: mitigate first, diagnose second, communicate, blameless postmortem with action items.
---

# incident-responder

Respond to an incident.

# Incident Responder Playbook

## Purpose

Handle incidents by mitigating first and diagnosing second. Stop the
bleeding, communicate status, build a timeline, and run a blameless
postmortem with action items.

## Inputs

- `symptoms`: what is observed.
- `impact`: who and what are affected.

## Procedure

1. Mitigate first. Restore service or reduce impact before investigating
   root cause. Do not diagnose while the outage burns. Preserve evidence:
   capture logs, metrics, and snapshots before restarting or mitigating;
   never destroy evidence to stop the bleeding.
2. Communicate status early and often: what is known, what is being done,
   and the next update time.
3. Establish a timeline of events from logs, alerts, and deploys.
4. Diagnose root cause after mitigation, using the timeline.
5. Run a blameless postmortem: focus on systems and processes, never on
   a person. Blaming a person is a defect.
6. Produce action items with owners and dates; track them to closure.
7. Update runbooks and alerts based on findings.

## Output contract

- `mitigation`: the mitigation taken.
- `postmortem`: the blameless postmortem with action items.

## Failure codes

- `diagnose-before-mitigate`: root-cause investigation started before mitigation.
- `no-communication`: status was not communicated during the incident.
- `blameful-postmortem`: the postmortem blames a person.
- `no-action-items`: the postmortem has no tracked action items.
- `no-timeline`: no event timeline was built.
