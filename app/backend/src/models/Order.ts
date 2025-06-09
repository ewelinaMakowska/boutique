import { Op, DataTypes, type ModelAttributes } from 'sequelize'
import { BaseModel, type BaseModelOptions } from './BaseModel'
import {
  getSortOrder,
  makeRowsSendableWithSelectedAttributes,
  extractSendableAttributesFromObject,
  parseJson,
} from '../helpers/misc'
import { Product } from '../models/Product'

export const orderAttributes: ModelAttributes = {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
    allowNull: false,
  },
  userId: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    allowNull: true,
  },
  status: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  paymentMethod: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  shippingMethod: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  parcelLockerId: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  items: {
    type: DataTypes.JSON,
    allowNull: false,
  },
  totalPriceAtOrder: {
    type: DataTypes.DECIMAL,
    allowNull: false,
  },
  paymentIntentId: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  paymentStatus: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  currency: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  clientComments: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  createdAt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: BaseModel.sequelize.literal('CURRENT_TIMESTAMP'),
  },
  updatedAt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: BaseModel.sequelize.literal('CURRENT_TIMESTAMP'),
  },
  clientFullName: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  clientStreet: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  clientPostalCode: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  clientCity: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  clientCountryCode: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  clientPhonePrefix: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  clientPhoneNumber: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  clientEmail: {
    type: DataTypes.STRING,
    allowNull: true,
  },
}

export const orderOptions: BaseModelOptions = {
  modelName: 'Order',
  tableName: 'orders',
  timestamps: true,
  underscored: true,
  hooks: {
  },
}

export class Order extends BaseModel {
  static sendableAttributes = []
}
