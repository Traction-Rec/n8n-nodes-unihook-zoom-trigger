# n8n-nodes-unihook-zoom-trigger

An n8n community trigger node for Zoom webhook events, designed to work with [Unihook](https://github.com/tractionrec/n8n-unihook) so multiple n8n workflows can share a single Zoom Event Subscriptions URL.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/sustainable-use-license/) workflow automation platform.

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation.

## Unihook setup

Zoom only delivers events to **one** Event Subscriptions URL per app. Unihook receives all events at a single endpoint and forwards them to matching Zoom Trigger nodes in n8n.

1. Deploy [Unihook](https://github.com/tractionrec/n8n-unihook) with:
   - `ZOOM_WEBHOOK_SECRET` — your Zoom app Secret Token
   - `ZOOM_ALLOWED_EVENTS` — comma-separated list of event types Unihook may forward (platform allowlist)
2. In your Zoom Marketplace app → **Event Subscriptions**, set the notification URL to:
   ```
   https://<unihook-host>/zoom/events
   ```
3. In n8n, install this node and create workflows with Zoom Trigger nodes.
4. Add a **Zoom Trigger API** credential with the same Secret Token as Unihook's `ZOOM_WEBHOOK_SECRET`.

Do **not** point Zoom at the n8n production webhook URL shown on this node — that URL is internal; Unihook forwards to it.

## Operations

The trigger starts a workflow when a subscribed Zoom webhook event is received.

- Select specific event types, or choose **`* (All Allowlisted Events)`** to receive any event that Unihook forwards.
- The `*` wildcard is bounded by Unihook's `ZOOM_ALLOWED_EVENTS` — it cannot bypass the platform allowlist.

## Credentials

**Zoom Trigger API** requires:

| Field | Description |
|-------|-------------|
| Webhook Secret Token | Secret Token from your Zoom app Event Subscriptions settings. Must match Unihook's `ZOOM_WEBHOOK_SECRET`. |

This credential is used for webhook signature verification at the node. It does **not** authorize Zoom API actions.

## Authorization

Webhook delivery and API authorization are separate:

| Layer | Controls |
|-------|----------|
| Zoom app Event Subscriptions | Which events Zoom sends |
| Unihook `ZOOM_ALLOWED_EVENTS` | Which events Unihook forwards (ingress gate) |
| This node's event filter | Which forwarded events start this workflow |
| n8n Zoom OAuth on action nodes | What API operations the workflow can perform |

Per-user OAuth on this trigger does **not** filter which webhook payloads arrive. Use n8n's built-in Zoom OAuth credential on downstream nodes when your workflow calls Zoom APIs.

## Resources

* [Unihook](https://github.com/tractionrec/n8n-unihook)
* [Zoom webhooks documentation](https://developers.zoom.us/docs/api/webhooks/)
