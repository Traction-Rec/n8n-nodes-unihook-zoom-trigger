import { createHmac, timingSafeEqual } from 'crypto';

import type { IDataObject, IWebhookFunctions } from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';

function getHeaderValue(value: string | string[] | undefined): string | undefined {
	if (Array.isArray(value)) {
		return value[0];
	}

	return value;
}

function getRawBodyString(
	req: ReturnType<IWebhookFunctions['getRequestObject']>,
	bodyData: IDataObject,
): string {
	const rawBody = (req as { rawBody?: Buffer | string }).rawBody;

	if (Buffer.isBuffer(rawBody)) {
		return rawBody.toString('utf8');
	}

	if (typeof rawBody === 'string') {
		return rawBody;
	}

	return JSON.stringify(bodyData);
}

export function verifyZoomWebhookSignature(
	context: IWebhookFunctions,
	bodyData: IDataObject,
	webhookSecretToken: string,
): void {
	const node = context.getNode();
	const headers = context.getHeaderData();
	const signature = getHeaderValue(headers['x-zm-signature']);
	const timestamp = getHeaderValue(headers['x-zm-request-timestamp']);

	if (!signature || !timestamp) {
		throw new NodeOperationError(node, 'Missing Zoom webhook signature headers');
	}

	const req = context.getRequestObject();
	const message = `v0:${timestamp}:${getRawBodyString(req, bodyData)}`;
	const hashForVerify = createHmac('sha256', webhookSecretToken).update(message).digest('hex');
	const expectedSignature = `v0=${hashForVerify}`;

	const signatureBuffer = Buffer.from(signature);
	const expectedBuffer = Buffer.from(expectedSignature);

	if (
		signatureBuffer.length !== expectedBuffer.length ||
		!timingSafeEqual(signatureBuffer, expectedBuffer)
	) {
		throw new NodeOperationError(node, 'Invalid Zoom webhook signature');
	}
}
