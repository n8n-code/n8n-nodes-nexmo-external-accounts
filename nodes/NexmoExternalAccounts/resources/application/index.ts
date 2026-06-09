import type { INodeProperties } from 'n8n-workflow';

export const applicationDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					]
				}
			},
			"options": [
				{
					"name": "Link Application",
					"value": "Link Application",
					"action": "Link application to an account",
					"description": "Link application to an account",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/{{$parameter[\"provider\"]}}/{{$parameter[\"external_id\"]}}/applications"
						}
					}
				},
				{
					"name": "Unli Without Applicationnk Application",
					"value": "Unli Without Applicationnk Application",
					"action": "Unlink application from an account",
					"description": "Unlink application from an account",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/{{$parameter[\"provider\"]}}/{{$parameter[\"external_id\"]}}/applications/{{$parameter[\"application_id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /{provider}/{external_id}/applications",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Link Application"
					]
				}
			}
		},
		{
			"displayName": "Provider",
			"name": "provider",
			"required": true,
			"description": "Provider of the account you want to assign an application to",
			"default": "messenger",
			"type": "options",
			"options": [
				{
					"name": "Messenger",
					"value": "messenger"
				},
				{
					"name": "Viber Service Msg",
					"value": "viber_service_msg"
				},
				{
					"name": "Whatsapp",
					"value": "whatsapp"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Link Application"
					]
				}
			}
		},
		{
			"displayName": "External ID",
			"name": "external_id",
			"required": true,
			"description": "External id of the account you want to assign an application to. This is channel dependent. For Facebook it will be your Facebook Page ID, for Viber your Viber Service Message ID and for WhatsApp your WhatsApp number.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Link Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Application",
			"name": "application",
			"type": "string",
			"default": "applicationId",
			"description": "There is just one application allowed per an account. The application type must be type \"messages\". For more information please see [Application API Spec](https://developer.nexmo.com/api/application.v2)",
			"routing": {
				"send": {
					"property": "application",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Link Application"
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
						"Application"
					],
					"operation": [
						"Link Application"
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
						"Application"
					],
					"operation": [
						"Link Application"
					]
				}
			}
		},
		{
			"displayName": "DELETE /{provider}/{external_id}/applications/{application_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Unli Without Applicationnk Application"
					]
				}
			}
		},
		{
			"displayName": "Provider",
			"name": "provider",
			"required": true,
			"description": "Provider of the account you want to unlink an application from",
			"default": "messenger",
			"type": "options",
			"options": [
				{
					"name": "Messenger",
					"value": "messenger"
				},
				{
					"name": "Viber Service Msg",
					"value": "viber_service_msg"
				},
				{
					"name": "Whatsapp",
					"value": "whatsapp"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Unli Without Applicationnk Application"
					]
				}
			}
		},
		{
			"displayName": "External ID",
			"name": "external_id",
			"required": true,
			"description": "External id of the account you want to unlink an application from",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Unli Without Applicationnk Application"
					]
				}
			}
		},
		{
			"displayName": "Application ID",
			"name": "application_id",
			"required": true,
			"description": "Id of the application you want to unlink",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Application"
					],
					"operation": [
						"Unli Without Applicationnk Application"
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
						"Application"
					],
					"operation": [
						"Unli Without Applicationnk Application"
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
						"Application"
					],
					"operation": [
						"Unli Without Applicationnk Application"
					]
				}
			}
		},
];
