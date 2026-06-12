import type {
	IDataObject,
	IHookFunctions,
	INodeType,
	INodeTypeDescription,
	IWebhookFunctions,
	IWebhookResponseData,
} from 'n8n-workflow';
import { NodeConnectionTypes, NodeOperationError } from 'n8n-workflow';

import { zoomWebhookEventOptions } from './zoomWebhookEvents';

export class ZoomTrigger implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Zoom Trigger',
		name: 'zoomTrigger',
		icon: { light: 'file:zoom.svg', dark: 'file:zoom.dark.svg' },
		group: ['trigger'],
		version: 1,
		subtitle: '={{$parameter["event"].join(", ")}}',
		description:
			'Starts the workflow when Zoom webhook events are forwarded from Unihook. Requires Unihook for Zoom URL validation and signature verification.',
		defaults: {
			name: 'Zoom Trigger',
		},
		usableAsTool: {},
		inputs: [],
		outputs: [NodeConnectionTypes.Main],
		webhooks: [
			{
				name: 'default',
				httpMethod: 'POST',
				responseMode: 'onReceived',
				path: 'webhook',
			},
		],
		properties: [
			{
				displayName:
					'This node requires Unihook. Point your Zoom app Event Subscriptions URL at https://<unihook-host>/zoom/events — not this node\'s production webhook URL. Unihook validates Zoom requests and forwards matching events here. Configure ZOOM_WEBHOOK_SECRET and ZOOM_ALLOWED_EVENTS on Unihook. Use the * wildcard to receive all allowlisted events. Use Zoom OAuth on downstream nodes for API actions.',
				name: 'notice',
				type: 'notice',
				default: '',
			},
			{
				displayName: 'Event',
				name: 'event',
				type: 'multiOptions',
				required: true,
				options: zoomWebhookEventOptions,
				default: [],
				description: 'The Zoom events to listen for',
			},
		],
	};

	webhookMethods = {
		default: {
			async checkExists(this: IHookFunctions): Promise<boolean> {
				return true;
			},
			async create(this: IHookFunctions): Promise<boolean> {
				return true;
			},
			async delete(this: IHookFunctions): Promise<boolean> {
				return true;
			},
		},
	};

	async webhook(this: IWebhookFunctions): Promise<IWebhookResponseData> {
		const body = this.getBodyData() as IDataObject;
		const event = body.event as string | undefined;
		const node = this.getNode();

		if (!event) {
			throw new NodeOperationError(node, 'Missing event field in Zoom webhook payload');
		}

		const configuredEvents = this.getNodeParameter('event', []) as string[];

		if (!configuredEvents.includes('*') && !configuredEvents.includes(event)) {
			return { noWebhookResponse: true };
		}

		return {
			workflowData: [
				this.helpers.returnJsonArray([
					{
						body,
						headers: this.getHeaderData(),
						query: this.getQueryData(),
					},
				]),
			],
		};
	}
}
