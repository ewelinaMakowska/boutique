const { DataTypes } = require('sequelize')
const sequelize = require('../config/database')

const Filters = sequelize.define('filters', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false
    },
    name: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    possible_values: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    ui_handler: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    createdAt: {
      type: DataTypes.DATE,
      defaultValue: sequelize.literal('CURRENT_TIMESTAMP')
    },
    updatedAt: {
      type: DataTypes.DATE,
      defaultValue: sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
    },
  }, 
  {
  timestamps: true,
  underscored: true,
  tableName: 'filters'
})

module.exports = Filters
