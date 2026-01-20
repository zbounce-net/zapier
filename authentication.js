'use strict'

const test = (z, bundle) =>
    z.request({
        url: "https://api.zbounce.net/v1/me",
        method: "GET"
    })

module.exports = {
    type: "custom",

    fields: [
        {
            key: "apiKey",
            label: "API Key",
            required: true,
            helpText: "You can find your API key in https://zbounce.net"
        }
    ],

    test,

    connectionLabel: "{{json.type}}"
}
