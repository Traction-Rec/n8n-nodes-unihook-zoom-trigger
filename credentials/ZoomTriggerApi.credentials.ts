import type { ICredentialType, INodeProperties } from 'n8n-workflow';

export class ZoomTriggerApi implements ICredentialType {
	name = 'zoomTriggerApi';

	displayName = 'Zoom Trigger API';

	icon = { light: 'file:zoom.svg', dark: 'file:zoom.dark.svg' } as const;

	documentationUrl = 'https://developers.zoom.us/docs/api/webhooks/';

	properties: INodeProperties[] = [
		{
			displayName: 'Webhook Secret Token',
			name: 'webhookSecretToken',
			type: 'string',
			typeOptions: {
				password: true,
			},
			default: '',
			required: true,
			description:
				'Secret token from your Zoom app Event Subscriptions settings. Used for URL validation challenges and webhook signature verification.',
		},
	];
}
