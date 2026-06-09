import type { INodeProperties } from 'n8n-workflow';

export const viberServiceMessageDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Viber Service Message"
					]
				}
			},
			"options": [
				{
					"name": "Get VSM Account",
					"value": "Get VSM Account",
					"action": "Retrieve a Viber Service Message account",
					"description": "Retrieve a Viber Service Message account",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/viber_service_msg/{{$parameter[\"external_id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /viber_service_msg/{external_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Viber Service Message"
					],
					"operation": [
						"Get VSM Account"
					]
				}
			}
		},
		{
			"displayName": "External ID",
			"name": "external_id",
			"required": true,
			"description": "External id of the account you want to retrieve. In this case it will be your Viber Service Message ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Viber Service Message"
					],
					"operation": [
						"Get VSM Account"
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
						"Viber Service Message"
					],
					"operation": [
						"Get VSM Account"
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
						"Viber Service Message"
					],
					"operation": [
						"Get VSM Account"
					]
				}
			}
		},
];
