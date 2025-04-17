import { DataTypes, type ModelAttributes } from 'sequelize'
import { BaseModel, type BaseModelOptions } from './BaseModel'

export const filtersAttributes: ModelAttributes = {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
    allowNull: false
  },
  name: {
    type: DataTypes.STRING,
    allowNull: true
  },
  possible_values: {
    type: DataTypes.STRING,
    allowNull: false,
    field: 'possible_values'
  },
  handler: {
    type: DataTypes.STRING,
    allowNull: true
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: BaseModel.sequelize.literal('CURRENT_TIMESTAMP')
  },
  updatedAt: {
    type: DataTypes.DATE,
    defaultValue: BaseModel.sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
  }
}

export const filtersOptions: BaseModelOptions = {
  modelName: 'Filters',
  tableName: 'filters',
  timestamps: true,
  underscored: true
}

export class Filters extends BaseModel {}
