'use strict'

const verifySignature = require('../utils/verifySignature')

module.exports = {
    key: 'scheduledMailingResults',
    noun: 'Scheduled Mailing Results',

    display: {
        label: 'Scheduled Mailing Results',
        description: 'Triggers when a scheduled mailing sends full results via webhook.'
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
                mailing_id: 'e7f3a1b2-3c4d-5e6f-7890-ab12cd34ef56',
                results: [
                    { email: 'john@example.com', delivered: true }
                ],
                finished_at: '2025-01-19T12:00:00Z'
            }
        ],

        sample: {
            mailing_id: 'e7f3a1b2-3c4d-5e6f-7890-ab12cd34ef56',
            results: [
                { email: 'john@example.com', delivered: true }
            ],
            finished_at: '2025-01-19T12:00:00Z'
        }
    }
}
