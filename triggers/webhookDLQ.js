'use strict'

const verifySignature = require('../utils/verifySignature')

module.exports = {
    key: 'webhookDLQ',
    noun: 'DLQ Event',

    display: {
        label: 'Webhook DLQ Event',
        description: 'Triggers when a webhook delivery fails and is sent to the DLQ URL.'
    },

    operation: {
        type: 'hook',

        performSubscribe: async () => ({}),
        performUnsubscribe: async () => ({}),

        perform: async (z, bundle) => {
            const req = bundle.cleanedRequest

            const ok = verifySignature(req, bundle.authData.apiKey)
            if (!ok) {
                throw new z.errors.Error('Invalid signature', 'InvalidSignature', 401)
            }

            return [req.content]
        },

        performList: async () => [
            {
                original_event: {
                    event: 'delivered',
                    email: 'john@example.com'
                },
                error: 'Timeout',
                retries: 3,
                timestamp: '2025-01-19T12:00:00Z'
            }
        ],

        sample: {
            original_event: {
                event: 'bounced',
                email: 'jane@example.com'
            },
            error: 'Webhook returned 500',
            retries: 3,
            timestamp: '2025-01-19T12:00:00Z'
        }
    }
}
