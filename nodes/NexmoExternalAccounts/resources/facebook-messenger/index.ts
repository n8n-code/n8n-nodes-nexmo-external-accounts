import type { INodeProperties } from 'n8n-workflow';

export const facebookMessengerDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Facebook Messenger"
					]
				}
			},
			"options": [
				{
					"name": "Create Messenger Account",
					"value": "Create Messenger Account",
					"action": "Create a Messenger account",
					"description": "Create a Messenger account",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/messenger"
						}
					}
				},
				{
					"name": "Delete Messenger Account",
					"value": "Delete Messenger Account",
					"action": "Delete a Messenger account",
					"description": "Delete a Messenger account",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/messenger/{{$parameter[\"external_id\"]}}"
						}
					}
				},
				{
					"name": "Get Messenger Account",
					"value": "Get Messenger Account",
					"action": "Retrieve a Messenger account",
					"description": "Retrieve a Messenger account",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/messenger/{{$parameter[\"external_id\"]}}"
						}
					}
				},
				{
					"name": "Update Messenger Account",
					"value": "Update Messenger Account",
					"action": "Update a Messenger account",
					"description": "Update a Messenger account",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/messenger/{{$parameter[\"external_id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /messenger",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Facebook Messenger"
					],
					"operation": [
						"Create Messenger Account"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Access Token",
			"name": "access_token",
			"type": "string",
			"default": "myAccessToken",
			"description": "This is the Facebook Business Page token. You can obtain the token using one of the following methods:\n\n* Linking your Facebook Business Page to your account [with our Dashboard tool](https://dashboard.nexmo.com/messages/social-channels/facebook-connect)\n* Requesting a Page Access Token using the steps in the [Facebook token reference](https://developers.facebook.com/docs/pages/access-tokens/)\n",
			"routing": {
				"send": {
					"property": "access_token",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facebook Messenger"
					],
					"operation": [
						"Create Messenger Account"
					]
				}
			}
		},
		{
			"displayName": "Applications",
			"name": "applications",
			"type": "json",
			"default": "[\n  \"optionalApplicationId\"\n]",
			"description": "Contains a list of application IDs which are linked to the account. <ul> <li>There is just one application allowed per an account.</li> <li>The application type must be type \"messages\".</li> </ul> For more information see [Application API spec](https://developer.nexmo.com/api/application.v2)",
			"routing": {
				"send": {
					"property": "applications",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facebook Messenger"
					],
					"operation": [
						"Create Messenger Account"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "External Id",
			"name": "external_id",
			"type": "string",
			"default": "12345678",
			"description": "This is the unique identifier within the provider's domain. In this case it is the Page ID for your Facebook Page. Go to your Facebook Page, click \"Settings\", click \"Messenger platform \" scroll down to \"Messenger link\" to find your Page ID.",
			"routing": {
				"send": {
					"property": "external_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facebook Messenger"
					],
					"operation": [
						"Create Messenger Account"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "optionalName",
			"description": "Custom account name",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facebook Messenger"
					],
					"operation": [
						"Create Messenger Account"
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
						"Facebook Messenger"
					],
					"operation": [
						"Create Messenger Account"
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
						"Facebook Messenger"
					],
					"operation": [
						"Create Messenger Account"
					]
				}
			}
		},
		{
			"displayName": "DELETE /messenger/{external_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Facebook Messenger"
					],
					"operation": [
						"Delete Messenger Account"
					]
				}
			}
		},
		{
			"displayName": "External Id",
			"name": "external_id",
			"required": true,
			"description": "External id of the account you want to delete. In this case it is the Facebook Page ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Facebook Messenger"
					],
					"operation": [
						"Delete Messenger Account"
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
						"Facebook Messenger"
					],
					"operation": [
						"Delete Messenger Account"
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
						"Facebook Messenger"
					],
					"operation": [
						"Delete Messenger Account"
					]
				}
			}
		},
		{
			"displayName": "GET /messenger/{external_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Facebook Messenger"
					],
					"operation": [
						"Get Messenger Account"
					]
				}
			}
		},
		{
			"displayName": "External Id",
			"name": "external_id",
			"required": true,
			"description": "External id of the account you want to retrieve. In this case it is the Facebook Page ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Facebook Messenger"
					],
					"operation": [
						"Get Messenger Account"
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
						"Facebook Messenger"
					],
					"operation": [
						"Get Messenger Account"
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
						"Facebook Messenger"
					],
					"operation": [
						"Get Messenger Account"
					]
				}
			}
		},
		{
			"displayName": "PATCH /messenger/{external_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Facebook Messenger"
					],
					"operation": [
						"Update Messenger Account"
					]
				}
			}
		},
		{
			"displayName": "External Id",
			"name": "external_id",
			"required": true,
			"description": "External id of the account you want to update. In this case it is the Facebook Page ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Facebook Messenger"
					],
					"operation": [
						"Update Messenger Account"
					]
				}
			}
		},
		{
			"displayName": "Access Token",
			"name": "access_token",
			"type": "string",
			"default": "updatedAccessToken",
			"routing": {
				"send": {
					"property": "access_token",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facebook Messenger"
					],
					"operation": [
						"Update Messenger Account"
					]
				}
			}
		},
		{
			"displayName": "Applications",
			"name": "applications",
			"type": "json",
			"default": "[\n  \"newApplicationId\"\n]",
			"routing": {
				"send": {
					"property": "applications",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facebook Messenger"
					],
					"operation": [
						"Update Messenger Account"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "newName",
			"description": "The new account name",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Facebook Messenger"
					],
					"operation": [
						"Update Messenger Account"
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
						"Facebook Messenger"
					],
					"operation": [
						"Update Messenger Account"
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
						"Facebook Messenger"
					],
					"operation": [
						"Update Messenger Account"
					]
				}
			}
		},
];
