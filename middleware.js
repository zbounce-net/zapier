'use strict'

// This function runs after every outbound request.
const handleBadResponses = (response, z, bundle) => {
    if (response.status === 401 || response.status === 403) {
        throw new z.errors.Error(
            "The API Key you supplied is incorrect",
            "AuthenticationError",
            response.status
        )
    }

    return response
}


// This function runs before every outbound request.
const includeApiKey = (request, z, bundle) => {
    if (bundle.authData.apiKey) {
        request.headers = request.headers || {}
        request.headers['X-API-Key'] = bundle.authData.apiKey
    }

    return request
}

module.exports = {
    befores: [includeApiKey],
    afters: [handleBadResponses],
}
