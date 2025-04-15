import { DataTypes, UUIDV4, type ModelAttributes } from 'sequelize'
import BaseModel from './BaseModel'
import { updateEmptyStocks } from '../triggers'
import type { BaseModelOptions } from './BaseModel'

export default class Product extends BaseModel {
  static initModel(
    attributes: ModelAttributes,
    options: BaseModelOptions
  ) {
    return super.initModel(attributes, options)
  }
}

export const productAttributes: ModelAttributes = {
  id: {
    type: DataTypes.UUID,
    defaultValue: UUIDV4,
    primaryKey: true,
    allowNull: false,
  },
  productPatternId: {
    type: DataTypes.UUID,
    allowNull: true,
    field: 'product_pattern_id'
  },
  image: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  color: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  stock: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
  },
  size: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  createdAt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: BaseModel.sequelize.literal('CURRENT_TIMESTAMP')
  },
  updatedAt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: BaseModel.sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
  }
}

export const productOptions: BaseModelOptions = {
  modelName: 'Product',
  tableName: 'products',
  timestamps: true,
  underscored: true,
  hooks: {
    afterUpdate: updateEmptyStocks
  }
}