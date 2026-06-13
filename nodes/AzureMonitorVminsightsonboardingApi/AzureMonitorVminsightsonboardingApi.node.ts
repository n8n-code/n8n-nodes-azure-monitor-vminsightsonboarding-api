import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureMonitorVminsightsonboardingApi implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Monitor Vminsightsonboarding API',
                name: 'N8nDevAzureMonitorVminsightsonboardingApi',
                icon: { light: 'file:./azure-monitor-vminsightsonboarding-api.png', dark: 'file:./azure-monitor-vminsightsonboarding-api.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'API for VM Insights Onboarding Management',
                defaults: { name: 'Azure Monitor Vminsightsonboarding API' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureMonitorVminsightsonboardingApiApi',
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
			"options": [],
			"default": ""
		},
		
                ],
        };
}
