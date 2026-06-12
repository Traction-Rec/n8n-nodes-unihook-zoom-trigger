# n8n-nodes-unihook-zoom-trigger

An n8n community trigger node for Zoom webhook events.

**This node requires [Unihook](https://github.com/tractionrec/n8n-unihook).** It is not a standalone Zoom webhook receiver. Unihook handles Zoom URL validation, signature verification, and routing; this node only filters forwarded events and starts workflows.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/sustainable-use-license/) workflow automation platform.

## Why Unihook?

Zoom delivers Event Subscriptions to **one URL per app**. Unihook sits in front of n8n:

```text
Zoom → Unihook (validate + allowlist + route) → Zoom Trigger node(s) in n8n
```

Without Unihook you would need a single shared webhook URL for all workflows, or point Zoom directly at one n8n workflow — neither scales well for multiple automations.

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community/nodes/installation/) in the n8n community nodes documentation.

Install this package **and** deploy Unihook before configuring Zoom.

## Setup

### 1. Deploy Unihook

See the [Unihook repository](https://github.com/tractionrec/n8n-unihook) for deployment. Required environment variables:

| Variable | Description |
|----------|-------------|
| `ZOOM_WEBHOOK_SECRET` | Secret Token from your Zoom app Event Subscriptions settings |
| `ZOOM_ALLOWED_EVENTS` | Comma-separated allowlist of event types Unihook may forward |

Unihook performs Zoom URL validation (`endpoint.url_validation`) and `x-zm-signature` verification. **No credentials are configured on this node** — the secret lives only in Unihook.

### 2. Configure Zoom

In your Zoom Marketplace app → **Event Subscriptions**, set the notification URL to:

```text
https://<unihook-host>/zoom/events
```

Do **not** point Zoom at the production webhook URL shown on the Zoom Trigger node in n8n. That URL is an internal delivery endpoint; Unihook forwards to it.

### 3. Create n8n workflows

1. Add a **Zoom Trigger** node to a workflow.
2. Select the event types you want (or `* (All Allowlisted Events)`).
3. Activate the workflow. Unihook routes matching events to this node's webhook URL.

## Event filtering

| Layer | What it controls |
|-------|------------------|
| Zoom app Event Subscriptions | Which events Zoom sends |
| Unihook `ZOOM_ALLOWED_EVENTS` | Which events Unihook forwards (platform allowlist) |
| This node's event filter | Which forwarded events start **this** workflow |

The `*` wildcard receives any event Unihook forwards. It cannot bypass Unihook's allowlist.

## Output

Each execution receives one item:

```json
{
  "body": { "event": "meeting.started", "payload": { ... } },
  "headers": { ... },
  "query": { ... }
}
```

## API authorization

This trigger does **not** call the Zoom API and does not use OAuth. For downstream actions (create meeting, list users, etc.), use n8n's built-in Zoom OAuth credential on action nodes in the same workflow.

## Resources

* [Unihook](https://github.com/tractionrec/n8n-unihook) — required dependency
* [Zoom webhooks documentation](https://developers.zoom.us/docs/api/webhooks/)
