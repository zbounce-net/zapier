'use strict'

const perform = async (z, bundle) => {
    const response = await z.request({
        url: 'https://api.zbounce.net/v1/fast-verify',
        method: 'POST',
        body: {
            email: bundle.inputData.email
        }
    })

    return response.data
}

module.exports = {
    key: 'fastVerify',
    noun: 'Email Verification',

    display: {
        label: 'Fast Verify Email',
        description: 'Quickly verifies a single email address using ZBounce.'
    },

    operation: {
        inputFields: [
            {
                key: 'email',
                label: 'Email Address',
                type: 'string',
                required: true,
                helpText: 'The email address you want to verify.'
            }
        ],

        perform,

        sample: {
            email: 'john@example.com',
            result: 'deliverable',
            disposable: false,
            risky: false,
            mx: 'mx.example.com',
            reason: 'accepted'
        }
    }
}
