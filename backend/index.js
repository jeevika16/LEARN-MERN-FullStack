const dns = require('node:dns')
dns.setServers(['1.1.1.1', '8.8.8.8'])

const app = require('./app') // the actual Express application
const config = require('./utils/config')
const logger = require('./utils/logger')

app.listen(config.PORT, () => {
  logger.info(`Server running on port ${config.PORT}`)
})