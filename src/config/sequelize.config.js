require('ts-node/register'); // this line enable typeScript support for sequelize
const configg = require('./db.config');
module.exports = configg.default || configg;