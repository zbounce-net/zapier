'use strict'

const perform = async (z, bundle) => {
    const response = await z.request({
        url: 'https://api.zbounce.net/v1/domains',
        method: 'GET'
    })

    return response.data
}

module.exports = {
    key: 'listDomains',
    noun: 'Domain',

    display: {
        label: 'List Domains',
        description: 'Returns all sender domains associated with your API key.'
    },

    operation: {
        inputFields: [],

        perform,

        sample: {
            domain: 'example.com',
            status: 'active',
            expires_at: 1735689600,
            records: []
        }
    }
}
