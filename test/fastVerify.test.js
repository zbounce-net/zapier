require('dotenv').config()

const zapier = require('zapier-platform-core')
const App = require('../index')
const appTester = zapier.createAppTester(App)

describe('fast verify', () => {
    it('verifies an email', async () => {
        const bundle = {
            authData: {
                apiKey: process.env.API_KEY
            },
            inputData: {
                email: 'john.doe@example.com'
            }
        }

        const result = await appTester(
            App.creates.fastVerify.operation.perform,
            bundle
        )

        expect(result).toHaveProperty('email')
        expect(result.email).toBe('john.doe@example.com')
    })
})
