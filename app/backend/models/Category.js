const { DataTypes } = require('sequelize')
const sequelize = require('../config/database')

const Category = sequelize.define('category', {
  id: {
    type: DataTypes.INTEGER, //todo: powinno być type: DataTypes.UUID, ale trzeba uzgodnić w bazie
    //defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
    allowNull: false
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  parentId: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'categories',
      key: 'id'
    },
    onDelete: 'SET NULL',
    onUpdate: 'CASCADE'
  }
}, {
  timestamps: true,
  underscored: true,
  tableName: 'categories'
})

Category.hasMany(Category, { foreignKey: 'parent_id', as: 'subcategories' })
Category.belongsTo(Category, { foreignKey: 'parent_id', as: 'parentCategory' })

module.exports = Category
