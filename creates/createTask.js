'use strict'

const perform = async (z, bundle) => {
    const body = {
        emails: bundle.inputData.emails.split(',').map(e => e.trim())
    }

    if (bundle.inputData.tags) {
        body.tags = bundle.inputData.tags.split(',').map(t => t.trim())
    }

    if (bundle.inputData.webhook_url) {
        body.webhook = {
            url: bundle.inputData.webhook_url,
            mode: bundle.inputData.webhook_mode || 'completed'
        }

        if (bundle.inputData.webhook_secret) {
            body.webhook.secret = bundle.inputData.webhook_secret
        }

        if (bundle.inputData.webhook_max_retries) {
            body.webhook.max_retries = bundle.inputData.webhook_max_retries
        }

        if (bundle.inputData.webhook_timeout_ms) {
            body.webhook.timeout_ms = bundle.inputData.webhook_timeout_ms
        }

        if (bundle.inputData.webhook_dlq_url) {
            body.webhook.dlq_url = bundle.inputData.webhook_dlq_url
        }

    }

    const response = await z.request({
        url: 'https://api.zbounce.net/v1/tasks',
        method: 'POST',
        body
    })

    return response.data
}

module.exports = {
    key: 'createTask',
    noun: 'Verification Task',

    display: {
        label: 'Create Verification Task',
        description: 'Creates a bulk email verification task in ZBounce.'
    },

    operation: {
        inputFields: [
            {
                key: 'emails',
                label: 'Emails',
                type: 'string',
                required: true,
                helpText: 'Comma-separated list of email addresses.'
            },
            {
                key: 'tags',
                label: 'Tags',
                type: 'string',
                required: false,
                helpText: 'Comma-separated tags (optional).'
            },
            {
                key: 'webhook_url',
                label: 'Webhook URL',
                type: 'string',
                required: false,
                helpText: 'If provided, ZBounce will send task completion or results to this URL.'
            },
            {
                key: 'webhook_mode',
                label: 'Webhook Mode',
                type: 'string',
                required: false,
                choices: ['completed', 'results'],
                helpText: 'completed = only final status, results = full results payload.'
            },
            {
                key: 'webhook_secret',
                label: 'Webhook Secret',
                type: 'string',
                required: false,
                helpText: 'Optional HMAC secret for webhook signing.'
            },
            {
                key: 'webhook_max_retries',
                label: 'Webhook Max Retries',
                type: 'integer',
                required: false
            },
            {
                key: 'webhook_timeout_ms',
                label: 'Webhook Timeout (ms)',
                type: 'integer',
                required: false
            },
            {
                key: 'webhook_dlq_url',
                label: 'Webhook DLQ URL',
                type: 'string',
                required: false,
                helpText: 'Optional URL for dead-letter queue if webhook delivery fails.'
            }
        ],

        perform,

        sample: {
            task_id: '123e4567-e89b-12d3-a456-426614174000',
            accepted: 10,
            skipped: 0
        }
    }
}
