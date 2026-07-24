// .sequelizerc points sequelize-cli at this file, but the project only ships
// a TypeScript config (config.ts). This shim lets the CLI load it directly.
require('ts-node/register/transpile-only')

module.exports = require('./config.ts').default
