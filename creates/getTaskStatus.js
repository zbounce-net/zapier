'use strict'

const perform = async (z, bundle) => {
    const taskId = bundle.inputData.task_id

    const response = await z.request({
        url: `https://api.zbounce.net/v1/tasks/${taskId}`,
        method: 'GET'
    })

    return response.data
}

module.exports = {
    key: 'getTaskStatus',
    noun: 'Task Status',

    display: {
        label: 'Get Task Status',
        description: 'Fetches the current status of a verification task.'
    },

    operation: {
        inputFields: [
            {
                key: 'task_id',
                label: 'Task ID',
                type: 'string',
                required: true
            }
        ],

        perform,

        sample: {
            task_id: '123e4567-e89b-12d3-a456-426614174000',
            status: 'processing',
            total: 100,
            processed: 42,
            accepted: 40,
            skipped: 2,
            created_at: '2025-01-19T12:00:00Z'
        }
    }
}
