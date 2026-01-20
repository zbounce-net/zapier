'use strict'

const perform = async (z, bundle) => {
    const template = {
        from: bundle.inputData.template_from,
        subject: bundle.inputData.template_subject
    }

    if (bundle.inputData.template_reply_to) template.reply_to = bundle.inputData.template_reply_to
    if (bundle.inputData.template_text) template.text = bundle.inputData.template_text
    if (bundle.inputData.template_html) template.html = bundle.inputData.template_html

    const body = {
        template,
        recipients: bundle.inputData.recipients.split(',').map(r => r.trim()),
        scheduled_time: bundle.inputData.scheduled_time,
        timezone: bundle.inputData.timezone,
        recurring: bundle.inputData.recurring || false
    }

    if (bundle.inputData.recurrence_interval) {
        body.recurrence_interval = bundle.inputData.recurrence_interval
    }

    if (bundle.inputData.tags) {
        body.tags = bundle.inputData.tags.split(',').map(t => t.trim())
    }

    // Webhook
    if (
        bundle.inputData.webhook_url ||
        bundle.inputData.webhook_event_url ||
        bundle.inputData.webhook_dlq_url
    ) {
        body.webhook = {}

        if (bundle.inputData.webhook_url) {
            body.webhook.url = bundle.inputData.webhook_url
            body.webhook.mode = bundle.inputData.webhook_mode || 'completed'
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

        if (bundle.inputData.webhook_event_url) {
            body.webhook.event_url = bundle.inputData.webhook_event_url
        }
    }

    const response = await z.request({
        url: 'https://api.zbounce.net/v1/scheduled-mailings',
        method: 'POST',
        body
    })

    return response.data
}

module.exports = {
    key: 'createScheduledMailing',
    noun: 'Scheduled Mailing',

    display: {
        label: 'Create Scheduled Mailing',
        description: 'Schedules an email mailing to be sent at a specific time or on a recurring basis.'
    },

    operation: {
        inputFields: [
            { key: 'template_from', label: 'From', required: true },
            { key: 'template_reply_to', label: 'Reply-To', type: 'string' },
            { key: 'template_subject', label: 'Subject', required: true },
            { key: 'template_text', label: 'Text Body', type: 'text' },
            { key: 'template_html', label: 'HTML Body', type: 'text' },

            { key: 'recipients', label: 'Recipients (comma-separated)', required: true },

            { key: 'scheduled_time', label: 'Scheduled Time (ISO8601)', required: true },
            { key: 'timezone', label: 'Timezone', required: true },

            { key: 'recurring', label: 'Recurring', type: 'boolean' },
            { key: 'recurrence_interval', label: 'Recurrence Interval', helpText: 'Example: 1 week' },

            { key: 'tags', label: 'Tags', type: 'string' },

            // Webhook
            { key: 'webhook_url', label: 'Webhook URL', type: 'string' },
            { key: 'webhook_mode', label: 'Webhook Mode', choices: ['completed', 'results'] },
            { key: 'webhook_secret', label: 'Webhook Secret', type: 'string' },
            { key: 'webhook_max_retries', label: 'Webhook Max Retries', type: 'integer' },
            { key: 'webhook_timeout_ms', label: 'Webhook Timeout (ms)', type: 'integer' },
            { key: 'webhook_dlq_url', label: 'Webhook DLQ URL', type: 'string' },
            { key: 'webhook_event_url', label: 'Webhook Event URL', type: 'string' }
        ],

        perform,

        sample: {
            mailing: {
                id: 'e7f3a1b2-3c4d-5e6f-7890-ab12cd34ef56',
                scheduled_time: '2025-01-20T10:00:00Z',
                timezone: 'Europe/Paris',
                recurring: false
            }
        }
    }
}
