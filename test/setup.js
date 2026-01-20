require('dotenv').config()

const zapier = require('zapier-platform-core')
const App = require('../index')
const appTester = zapier.createAppTester(App)

module.exports = async () => {
    const bundle = {
        authData: {
            apiKey: process.env.API_KEY
        },
        inputData: {
            emails: 'test@example.com'
        }
    }

    const result = await appTester(
        App.creates.createTask.operation.perform,
        bundle
    )

    global.__TEST_TASK_ID__ = result.task_id
}
