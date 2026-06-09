import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { accountDescription } from './resources/account';
import { facebookMessengerDescription } from './resources/facebook-messenger';
import { viberServiceMessageDescription } from './resources/viber-service-message';
import { whatsAppDescription } from './resources/whats-app';
import { applicationDescription } from './resources/application';

export class NexmoExternalAccounts implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Nexmo External Accounts',
		name: 'N8nDevNexmoExternalAccounts',
		icon: { light: 'file:./nexmo-external-accounts.svg', dark: 'file:./nexmo-external-accounts.dark.svg' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'External Accounts API is used to manage accounts for Viber Business Messages, Facebook Messenger and Whatsapp for use in the Messages and [Dispa..',
		defaults: { name: 'Nexmo External Accounts' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevNexmoExternalAccountsApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Account",
					"value": "Account",
					"description": "An external-account used as the `from` field in the Messages API and Dispatch API"
				},
				{
					"name": "Facebook Messenger",
					"value": "Facebook Messenger",
					"description": "Managing your [Facebook Messenger](https://developer.nexmo.com/messages/concepts/facebook) account"
				},
				{
					"name": "Viber Service Message",
					"value": "Viber Service Message",
					"description": "Managing your [Viber Service Message](https://developer.nexmo.com/messages/concepts/viber) account"
				},
				{
					"name": "Whats App",
					"value": "Whats App",
					"description": ""
				},
				{
					"name": "Application",
					"value": "Application",
					"description": "Inbound messages to an external account which is linked to an application will be delivered to the application's inbound URL."
				}
			],
			"default": ""
		},
		...accountDescription,
		...facebookMessengerDescription,
		...viberServiceMessageDescription,
		...whatsAppDescription,
		...applicationDescription
		],
	};
}
