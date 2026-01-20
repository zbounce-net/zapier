'use strict'

const perform = async (z, bundle) => {
    const template = {
        from: bundle.inputData.template_from,
        subject: bundle.inputData.template_subject
    }

    if (bundle.inputData.template_reply_to) {
        template.reply_to = bundle.inputData.template_reply_to
    }

    if (bundle.inputData.template_text) {
        template.text = bundle.inputData.template_text
    }

    if (bundle.inputData.template_html) {
        template.html = bundle.inputData.template_html
    }

    if (bundle.inputData.template_amp_html) {
        template.amp_html = bundle.inputData.template_amp_html
    }

    if (bundle.inputData.template_priority) {
        template.priority = bundle.inputData.template_priority
    }

    if (bundle.inputData.template_headers) {
        try {
            template.headers = JSON.parse(bundle.inputData.template_headers)
        } catch (e) {
            throw new z.errors.Error('Headers must be valid JSON')
        }
    }

    // Attachments (line items)
    if (bundle.inputData.attachments) {
        template.attachments = bundle.inputData.attachments.map(a => ({
            name: a.name,
            mime: a.mime,
            b64: a.b64
        }))
    }

    // Recipients (line items)
    const recipients = bundle.inputData.recipients.map(r => {
        let data = {}
        if (r.data_json) {
            try {
                data = JSON.parse(r.data_json)
            } catch (e) {
                throw new z.errors.Error('Recipient data must be valid JSON')
            }
        }

        return {
            addr: r.addr,
            data
        }
    })

    const body = {
        template,
        recipients,
        validate: bundle.inputData.validate || false,
        skip_disposable: bundle.inputData.skip_disposable || false,
        skip_risky: bundle.inputData.skip_risky || false
    }

    if (bundle.inputData.tags) {
        body.tags = bundle.inputData.tags.split(',').map(t => t.trim())
    }

    // Webhook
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

        if (bundle.inputData.webhook_event_url) {
            body.webhook.event_url = bundle.inputData.webhook_event_url
        }
    }

    const response = await z.request({
        url: 'https://api.zbounce.net/v1/send-batch',
        method: 'POST',
        body
    })

    return response.data
}

module.exports = {
    key: 'sendBatch',
    noun: 'Batch Email',

    display: {
        label: 'Send Batch Email',
        description: 'Sends a templated email to multiple recipients using ZBounce.'
    },

    operation: {
        inputFields: [

            // TEMPLATE
            { key: 'template_from', label: 'From', type: 'string', required: true },
            { key: 'template_reply_to', label: 'Reply-To', type: 'string' },
            { key: 'template_subject', label: 'Subject', type: 'string', required: true },
            { key: 'template_text', label: 'Text Body', type: 'text' },
            { key: 'template_html', label: 'HTML Body', type: 'text' },
            { key: 'template_amp_html', label: 'AMP HTML', type: 'text' },
            {
                key: 'template_priority',
                label: 'Priority',
                type: 'string',
                choices: ['low', 'normal', 'high']
            },
            {
                key: 'template_headers',
                label: 'Custom Headers (JSON)',
                type: 'text',
                helpText: 'Example: {"X-Custom": "Value"}'
            },

            // ATTACHMENTS
            {
                key: 'attachments',
                label: 'Attachments',
                children: [
                    { key: 'name', label: 'File Name', type: 'string', required: true },
                    { key: 'mime', label: 'MIME Type', type: 'string', required: true },
                    { key: 'b64', label: 'Base64 Content', type: 'text', required: true }
                ]
            },

            // RECIPIENTS
            {
                key: 'recipients',
                label: 'Recipients',
                children: [
                    { key: 'addr', label: 'Email Address', type: 'string', required: true },
                    {
                        key: 'data_json',
                        label: 'Template Variables (JSON)',
                        type: 'text',
                        helpText: 'Example: {"name": "John", "code": "abc"}'
                    }
                ]
            },

            // OPTIONS
            { key: 'validate', label: 'Validate Emails', type: 'boolean' },
            { key: 'skip_disposable', label: 'Skip Disposable', type: 'boolean' },
            { key: 'skip_risky', label: 'Skip Risky', type: 'boolean' },
            { key: 'tags', label: 'Tags (comma-separated)', type: 'string' },

            // WEBHOOK
            { key: 'webhook_url', label: 'Webhook URL', type: 'string' },
            {
                key: 'webhook_mode',
                label: 'Webhook Mode',
                type: 'string',
                choices: ['completed', 'results']
            },
            { key: 'webhook_secret', label: 'Webhook Secret', type: 'string' },
            { key: 'webhook_max_retries', label: 'Webhook Max Retries', type: 'integer' },
            { key: 'webhook_timeout_ms', label: 'Webhook Timeout (ms)', type: 'integer' },
            { key: 'webhook_dlq_url', label: 'Webhook DLQ URL', type: 'string' },
            { key: 'webhook_event_url', label: 'Webhook Event URL', type: 'string' },
        ],

        perform,

        sample: {
            task_id: '6b2c0c5a-9f4d-4fa8-9d4c-6b57dd12a4d1',
            accepted: 5,
            skipped: 1
        }
    }
}
