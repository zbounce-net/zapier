'use strict'

const verifySignature = require('../utils/verifySignature')

module.exports = {
    key: 'batchEmailEvent',
    noun: 'Email Event',

    display: {
        label: 'Email Event (Per Recipient)',
        description: 'Triggers when an individual email event (delivered, bounced, opened, etc.) is received.'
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
                event: 'delivered',
                email: 'john@example.com',
                task_id: '6b2c0c5a-9f4d-4fa8-9d4c-6b57dd12a4d1',
                timestamp: '2025-01-19T12:00:00Z'
            }
        ],

        sample: {
            event: 'opened',
            email: 'john@example.com',
            task_id: '6b2c0c5a-9f4d-4fa8-9d4c-6b57dd12a4d1',
            timestamp: '2025-01-19T12:00:00Z'
        }
    }
}
