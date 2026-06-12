import { createHmac } from 'crypto';

import type {
	ICredentialTestFunctions,
	ICredentialsDecrypted,
	IDataObject,
	IHookFunctions,
	INodeCredentialTestResult,
	INodeType,
	INodeTypeDescription,
	IWebhookFunctions,
	IWebhookResponseData,
} from 'n8n-workflow';
import { NodeConnectionTypes, NodeOperationError } from 'n8n-workflow';

import { zoomWebhookEventOptions } from './zoomWebhookEvents';
import { verifyZoomWebhookSignature } from './zoomWebhookSignature';

export class ZoomTrigger implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Zoom Trigger',
		name: 'zoomTrigger',
		icon: { light: 'file:zoom.svg', dark: 'file:zoom.dark.svg' },
		group: ['trigger'],
		version: 1,
		subtitle: '={{$parameter["event"].join(", ")}}',
		description: 'Starts the workflow when Zoom webhook events occur',
		defaults: {
			name: 'Zoom Trigger',
		},
		usableAsTool: {},
		inputs: [],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'zoomTriggerApi',
				required: true,
				testedBy: 'zoomTriggerApiAuth',
			},
		],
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
					'Configure your Zoom app Event Subscriptions with your Unihook URL (https://<unihook-host>/zoom/events), not this node\'s production webhook URL. Unihook forwards matching events here. Use the same Secret Token in credentials as Unihook\'s ZOOM_WEBHOOK_SECRET. The * wildcard receives all allowlisted events only. Use Zoom OAuth on downstream nodes for API actions.',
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

	methods = {
		credentialTest: {
			async zoomTriggerApiAuth(
				this: ICredentialTestFunctions,
				credential: ICredentialsDecrypted,
			): Promise<INodeCredentialTestResult> {
				const token = credential.data?.webhookSecretToken as string | undefined;

				if (!token) {
					return {
						status: 'Error',
						message: 'Webhook secret token is required',
					};
				}

				return {
					status: 'OK',
					message:
						'Credentials look valid. Validate the webhook URL in your Zoom app to complete setup.',
				};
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

		const credentials = await this.getCredentials('zoomTriggerApi');
		const secret = credentials.webhookSecretToken as string;

		if (!secret) {
			throw new NodeOperationError(node, 'Webhook secret token is required');
		}

		verifyZoomWebhookSignature(this, body, secret);

		if (event === 'endpoint.url_validation') {
			const plainToken = (body.payload as IDataObject | undefined)?.plainToken as
				| string
				| undefined;

			if (!plainToken) {
				throw new NodeOperationError(
					node,
					'Missing plainToken in Zoom URL validation payload',
				);
			}

			const encryptedToken = createHmac('sha256', secret).update(plainToken).digest('hex');

			return {
				webhookResponse: {
					plainToken,
					encryptedToken,
				},
			};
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
