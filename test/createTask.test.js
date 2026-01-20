require('dotenv').config()

const zapier = require('zapier-platform-core')
const App = require('../index')
const appTester = zapier.createAppTester(App)

describe('create task', () => {
    it('creates a verification task', async () => {
        const bundle = {
            authData: {
                apiKey: process.env.API_KEY
            },
            inputData: {
                emails: 'john@example.com, jane@example.com'
            }
        }

        const result = await appTester(
            App.creates.createTask.operation.perform,
            bundle
        )

        expect(result).toHaveProperty('task_id')
    })
})
