import type { INodeProperties } from 'n8n-workflow';

export const whatsAppDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Whats App"
					]
				}
			},
			"options": [
				{
					"name": "Get WA Account",
					"value": "Get WA Account",
					"action": "Retrieve a Whatsapp account",
					"description": "Retrieve a Whatsapp account",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/whatsapp/{{$parameter[\"external_id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /whatsapp/{external_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Whats App"
					],
					"operation": [
						"Get WA Account"
					]
				}
			}
		},
		{
			"displayName": "External ID",
			"name": "external_id",
			"required": true,
			"description": "External id of the account you want to retrieve. In this case it will be the WhatsApp number.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Whats App"
					],
					"operation": [
						"Get WA Account"
					]
				}
			}
		},
		{
			"displayName": "Bearer Token",
			"name": "security_bearerauth",
			"type": "string",
			"default": "",
			"description": "HTTP bearer authentication for bearerAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Bearer ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Whats App"
					],
					"operation": [
						"Get WA Account"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Whats App"
					],
					"operation": [
						"Get WA Account"
					]
				}
			}
		},
];
