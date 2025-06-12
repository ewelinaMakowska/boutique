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

export class Order extends BaseModel {
  static sendableAttributes = []

  static async verifyProductsValidity (orderProducts: Array<OrderProductCore>): Promise<QuantityAndPriceVerificationResult> {
    const patternIds = [...new Set(orderProducts.map(p => p.model_id))]
    let dbProducts
    const t = await sequelize.transaction()

    console.log('patternIds', patternIds)
    try {
      const dbPatterns = await ProductPattern.multipleByIdsArray(patternIds)
      dbProducts = ProductPattern.transformPatternsArrayToProductsArray(dbPatterns)
        
      console.log('dbProducts', dbProducts)

      for (const op of orderProducts) {
        const dbProduct = dbProducts.find(dbP => dbP.id === op.product_id)

        if (!dbProduct) return {
          result: false,
          issue: 'product_unavailable',
          problematic_product_id: op.product_id,
          db_products: dbProducts
        }

        const exprectedPrice = Number(dbProduct.price) || Number(dbProduct.productPattern.price)
        const validPrice = Number(op.price) === exprectedPrice

        console.log('prices', op.price, exprectedPrice)

        const validQuantity = op.quantity <= dbProduct.stock

        if (!validPrice) return {
          result: false,
          issue: 'inconsistent_price',
          problematic_product_id: op.product_id,
          expected_price: exprectedPrice,
          real_price: Number(dbProduct.price),
          db_products: dbProducts
        }

        if (!validQuantity) return {
          result: false,
          issue: 'quantity_unavailable',
          problematic_product_id: op.product_id,
          available_quantity: Number(dbProduct.quantity),
          expected_quantity: Number(op.quantity),
          db_products: dbProducts
        }
      }
      //todo: if products are available 
        //decrease quantity
        //lock each one of them
      return {
        result: true,
        issue: null,
        db_products: dbProducts
      }
    } catch (error) {
      console.log(error)
      throw error
    }
  }

  static async addOrderWithTranscation (orderData: OrderWrapper) {
    const transaction = await Order.sequelize.transaction()

    const dataObj = {}
    Object.keys(orderAttributes).forEach(key => {
      console.log('key', key)
      console.log(orderData[key])
      console.log(' ')
      dataObj[key] = orderData[key]
    })

    console.log('dataObj', dataObj)

    try {
      const newOrder = await Order.create(dataObj, { transaction })
      await transaction.commit()
    } catch (error) {
      console.log(error)
      await transaction.rollback()
      throw error
    }
  }
}
