require('dotenv').config()

const zapier = require('zapier-platform-core')
const App = require('../index')
const appTester = zapier.createAppTester(App)

// Отключаем тест, пока нет активного домена
describe.skip('send batch', () => {
    it('creates a batch send task', async () => {
        const bundle = {
            authData: {
                apiKey: process.env.API_KEY
            },
            inputData: {
                template_from: 'info@example.com',
                template_subject: 'Hello',
                template_text: 'Hi {{.name}}',

                recipients: [
                    {
                        addr: 'john@example.com',
                        data_json: '{"name":"John"}'
                    }
                ]
            }
        }

        const result = await appTester(
            App.creates.sendBatch.operation.perform,
            bundle
        )

        expect(result).toHaveProperty('task_id')
    })
})
