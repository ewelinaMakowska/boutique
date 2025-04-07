const { DataTypes } = require('sequelize')
const sequelize = require('../config/database')

const LangMapping = sequelize.define('LangMapping', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false
    },
    keyEng: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    textPl: {
      type: DataTypes.STRING,
      allowNull: false,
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
  tableName: 'lang_mappings'
})

module.exports = LangMapping
