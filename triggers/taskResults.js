'use strict'

const verifySignature = require('../utils/verifySignature')

module.exports = {
    key: 'taskResults',
    noun: 'Task Results',

    display: {
        label: 'Task Results Ready',
        description: 'Triggers when a verification task sends full results via webhook.'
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
                results: [
                    { email: 'john@example.com', valid: true, disposable: false, exists: true }
                ],
                finished_at: '2025-01-19T12:00:00Z'
            }
        ],

        sample: {
            task_id: '123e4567-e89b-12d3-a456-426614174000',
            results: [
                { email: 'john@example.com', valid: true, disposable: false, exists: true }
            ],
            finished_at: '2025-01-19T12:00:00Z'
        }
    }
}
