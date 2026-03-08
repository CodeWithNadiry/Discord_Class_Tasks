const { Sequelize } = require("sequelize");

const sequelize = new Sequelize('demo_db','postgres', 'root', {
  host: 'localhost',
  dialect: 'postgres'
})

module.exports = sequelize;