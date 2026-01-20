'use strict'

const verifySignature = require('../utils/verifySignature')

module.exports = {
    key: 'taskCompleted',
    noun: 'Task Completed',

    display: {
        label: 'Task Completed',
        description: 'Triggers when a verification task finishes processing.'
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
                task_id: '123e4567-e89b-12d3-a456-426614174000',
                status: 'completed',
                accepted: 10,
                skipped: 0,
                finished_at: '2025-01-19T12:00:00Z'
            }
        ],

        sample: {
            task_id: '123e4567-e89b-12d3-a456-426614174000',
            status: 'completed',
            accepted: 10,
            skipped: 0,
            finished_at: '2025-01-19T12:00:00Z'
        }
    }
}
