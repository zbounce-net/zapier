'use strict'

const perform = async (z, bundle) => {
    const taskId = bundle.inputData.task_id
    const page = bundle.inputData.page || 1
    const perPage = bundle.inputData.per_page || 100

    const response = await z.request({
        url: `https://api.zbounce.net/v1/tasks-results/${taskId}`,
        method: 'GET',
        params: {
            page,
            per_page: perPage
        }
    })

    const data = response.data

    // Zapier expects an array
    return data.results || data.data || []
}

module.exports = {
    key: 'getTaskResults',
    noun: 'Task Results',

    display: {
        label: 'Get Task Results',
        description: 'Fetches paginated verification results for a completed task.'
    },

    operation: {
        inputFields: [
            {
                key: 'task_id',
                label: 'Task ID',
                type: 'string',
                required: true
            },
            {
                key: 'page',
                label: 'Page',
                type: 'integer',
                required: false,
                helpText: 'Defaults to 1'
            },
            {
                key: 'per_page',
                label: 'Items per page',
                type: 'integer',
                required: false,
                helpText: 'Defaults to 100, max 1000'
            }
        ],

        perform,

        sample: {
            email: 'john@example.com',
            valid: true,
            disposable: false,
            exists: true
        }
    }
}
