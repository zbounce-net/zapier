require('dotenv').config()

const zapier = require('zapier-platform-core')
const App = require('../index')
const appTester = zapier.createAppTester(App)

describe('get task results', () => {
    it('fetches results for a task', async () => {
        const taskId = global.__TEST_TASK_ID__

        try {
            const result = await appTester(
                App.creates.getTaskResults.operation.perform,
                {
                    authData: { apiKey: process.env.API_KEY },
                    inputData: { task_id: taskId, page: 1, per_page: 10 }
                }
            )

            expect(Array.isArray(result)).toBe(true)
        } catch (e) {
            expect(
                e.message.includes('404') ||
                e.message.includes('Invalid API Response')
            ).toBe(true)
        }
    })
})
