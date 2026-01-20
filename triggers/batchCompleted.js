'use strict'

const verifySignature = require('../utils/verifySignature')

module.exports = {
    key: 'batchCompleted',
    noun: 'Batch Completed',

    display: {
        label: 'Batch Completed',
        description: 'Triggers when a batch email send finishes processing.'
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
                task_id: '6b2c0c5a-9f4d-4fa8-9d4c-6b57dd12a4d1',
                status: 'completed',
                accepted: 5,
                skipped: 1,
                finished_at: '2025-01-19T12:00:00Z'
            }
        ],

        sample: {
            task_id: '6b2c0c5a-9f4d-4fa8-9d4c-6b57dd12a4d1',
            status: 'completed',
            accepted: 5,
            skipped: 1,
            finished_at: '2025-01-19T12:00:00Z'
        }
    }
}
