'use strict'

const perform = async (z, bundle) => {
    const response = await z.request({
        url: 'https://api.zbounce.net/v1/domains',
        method: 'POST',
        body: {
            domain: bundle.inputData.domain
        }
    })

    return response.data
}

module.exports = {
    key: 'addDomain',
    noun: 'Domain',

    display: {
        label: 'Add Domain',
        description: 'Registers a new sender domain and returns required DNS records.'
    },

    operation: {
        inputFields: [
            {
                key: 'domain',
                label: 'Domain Name',
                type: 'string',
                required: true,
                helpText: 'Example: example.com'
            }
        ],

        perform,

        sample: {
            domain: 'example.com',
            status: 'pending',
            expires_at: 1735689600,
            records: [
                { name: 'example.com', value: 'v=spf1 include:spf.zbounce.net -all' },
                { name: 'zb123._domainkey.example.com', value: 'v=DKIM1; k=rsa; p=...' },
                { name: '_dmarc.example.com', value: 'v=DMARC1; p=none; rua=mailto:dmarc@zbounce.net' }
            ]
        }
    }
}
