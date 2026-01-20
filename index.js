const authentication = require('./authentication')
const { befores = [], afters = [] } = require('./middleware')

const fastVerify = require('./creates/fastVerify')
const createTask = require('./creates/createTask')

const getTaskResults = require('./creates/getTaskResults')
const getTaskStatus = require('./creates/getTaskStatus')

const sendBatch = require('./creates/sendBatch')

const taskCompleted = require('./triggers/taskCompleted')
const taskResults = require('./triggers/taskResults')
const batchCompleted = require('./triggers/batchCompleted')

const listDomains = require('./creates/listDomains')
const addDomain = require('./creates/addDomain')
const verifyDomain = require('./creates/verifyDomain')

const createScheduledMailing = require('./creates/createScheduledMailing')

const scheduledMailingCompleted = require('./triggers/scheduledMailingCompleted')
const scheduledMailingResults = require('./triggers/scheduledMailingResults')
const batchEmailEvent = require('./triggers/batchEmailEvent')
const webhookDLQ = require('./triggers/webhookDLQ')



module.exports = {
  version: require('./package.json').version,
  platformVersion: require('zapier-platform-core').version,

  authentication,

  beforeRequest: [...befores],
  afterResponse: [...afters],

  triggers: {
    [taskCompleted.key]: taskCompleted,
    [taskResults.key]: taskResults,
    [batchCompleted.key]: batchCompleted,
    [scheduledMailingCompleted.key]: scheduledMailingCompleted,
    [scheduledMailingResults.key]: scheduledMailingResults,
    [batchEmailEvent.key]: batchEmailEvent,
    [webhookDLQ.key]: webhookDLQ,

  },

  searches: {},

  creates: {
    [fastVerify.key]: fastVerify,
    [createTask.key]: createTask,
    [getTaskResults.key]: getTaskResults,
    [getTaskStatus.key]: getTaskStatus,
    [sendBatch.key]: sendBatch,
    [listDomains.key]: listDomains,
    [addDomain.key]: addDomain,
    [verifyDomain.key]: verifyDomain,
    [createScheduledMailing.key]: createScheduledMailing,

  },


  resources: {}
}
