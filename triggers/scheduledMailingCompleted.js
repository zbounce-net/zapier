'use strict'

const verifySignature = require('../utils/verifySignature')

module.exports = {
    key: 'scheduledMailingCompleted',
    noun: 'Scheduled Mailing',

    display: {
        label: 'Scheduled Mailing Completed',
        description: 'Triggers when a scheduled mailing finishes sending.'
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
                status: 'completed',
                sent: 1200,
                failed: 3,
                finished_at: '2025-01-19T12:00:00Z'
            }
        ],

        sample: {
            mailing_id: 'e7f3a1b2-3c4d-5e6f-7890-ab12cd34ef56',
            status: 'completed',
            sent: 1200,
            failed: 3,
            finished_at: '2025-01-19T12:00:00Z'
        }
    }
}
