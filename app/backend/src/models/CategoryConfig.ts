import { DataTypes, type ModelAttributes } from 'sequelize'
import BaseModel from './BaseModel'
import type { BaseModelOptions } from './BaseModel'

export const categoryAttributes: ModelAttributes = {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
    allowNull: false
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  parentId: {
    type: DataTypes.UUID,
    allowNull: true,
    field: 'parent_id',
    references: {
      model: 'categories',
      key: 'id'
    },
    onDelete: 'SET NULL',
    onUpdate: 'CASCADE'
  }
}

export const categoryOptions: BaseModelOptions = {
  modelName: 'Category',
  tableName: 'categories',
  underscored: true,
  timestamps: false
}

export class Category extends BaseModel {}
