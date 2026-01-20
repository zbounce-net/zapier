'use strict'

const perform = async (z, bundle) => {
    const domain = bundle.inputData.domain

    const response = await z.request({
        url: `https://api.zbounce.net/v1/domains/${domain}`,
        method: 'PATCH'
    })

    return response.data
}

module.exports = {
    key: 'verifyDomain',
    noun: 'Domain',

    display: {
        label: 'Verify Domain DNS',
        description: 'Checks DNS TXT records for the domain and returns verification status.'
    },

    operation: {
        inputFields: [
            {
                key: 'domain',
                label: 'Domain Name',
                type: 'string',
                required: true
            }
        ],

        perform,

        sample: {
            verified: true
        }
    }
}
