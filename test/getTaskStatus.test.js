require('dotenv').config()

const zapier = require('zapier-platform-core')
const App = require('../index')
const appTester = zapier.createAppTester(App)

describe('get task status', () => {
    it('fetches task status', async () => {
        const taskId = global.__TEST_TASK_ID__

        const result = await appTester(
            App.creates.getTaskStatus.operation.perform,
            {
                authData: { apiKey: process.env.API_KEY },
                inputData: { task_id: taskId }
            }
        )

        expect(result).toHaveProperty('status')
    })
})
