import { Op, DataTypes, type ModelAttributes } from 'sequelize'
import { BaseModel, type BaseModelOptions } from './BaseModel'
import {
  getSortOrder,
  makeRowsSendableWithSelectedAttributes,
  extractSendableAttributesFromObject,
  parseJson,
} from '../helpers/misc'
import { Product } from '../models/Product'
import { ProductPattern } from './ProductPattern'
import { OrderProductCore, QuantityAndPriceVerificationResult } from '../types/OrderTypes'
import OrderWrapper from './OrderWrapper'
import sequelize from '../config/database'

const statuses = [
  'awaiting_payment',
  'paid',
  'payment_failed',
  'cancelled',
  'processing',
  'shipped',
  'delivered',
  'closed',
  'refunded',
  'expired',
  'returned',
  'complained',
  'return_requested',
  'waiting_for_return',
  'return_received',
  'return_rejected',
  'annulled',
]

const statusGroups = {
  payment: ['awaiting_payment', 'paid', 'payment_failed'],
  processing: ['processing', 'cancelled', 'expired'],
  shipping: ['shipped', 'delivered'],
  returnFlow: [
    'return_requested',
    'waiting_for_return',
    'return_received',
    'returned',
    'return_rejected',
  ],
  complaint: ['complained'],
  closure: ['refunded', 'closed', 'annulled'],
}

const paymentStatuses = [
  'unpaid',
  'pending',
  'authorized',
  'captured',
  'failed',
  'refunded',
  'partially_refunded',
  'cancelled',
  'expired',
  'chargeback',
  'disputed',
]

export const orderAttributes: ModelAttributes = {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
    allowNull: false,
    autoIncrement: true 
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
  products: {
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
  hooks: {},
}

export const sendableAttributes = [ 'id', 'status', 'paymentMethod', 'shippingMethod', 'products', 'totalPriceAtOrder', 'currency', 'parcelLockerId',  'clientFullName', 'clientStreet', 'clientPostalCode', 'clientCity', 'clientCountryCode', 'clientComments']

export class Order extends BaseModel {
  static sendableAttributes = []

  static async addOrderWithTranscation (orderData: OrderWrapper) {
    const transaction = await Order.sequelize.transaction()

    const dataObj = {}
    Object.keys(orderAttributes).forEach(key => {
      if (orderData[key] !== undefined) {
        dataObj[key] = orderData[key]
      } else {
        dataObj[key] = null
      }
    })

    try {
      const newOrder = await Order.create(dataObj, { transaction })
      await transaction.commit()
      return newOrder
    } catch (error) {
      console.log(error)
      await transaction.rollback()
      throw error
    }
  }
}
