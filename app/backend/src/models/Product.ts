import {
  Op,
  DataTypes,
  UUIDV4,
  type ModelAttributes,
  Transaction,
} from 'sequelize'
import { updateEmptyStocks } from '../triggers'
import { BaseModel, type BaseModelOptions } from './BaseModel'
import { parseJson } from '../helpers/misc'
import { ProductPattern } from './ProductPattern'
import { OrderProduct } from '../types/OrderTypes'
import OrderWrapper from './OrderWrapper'
import sequelize from '../config/database'

export const productAttributes: ModelAttributes = {
  id: {
    type: DataTypes.INTEGER,
    defaultValue: UUIDV4,
    primaryKey: true,
    allowNull: false,
    autoIncrement: true,
  },
  productPatternId: {
    type: DataTypes.UUID,
    allowNull: true,
    field: 'product_pattern_id',
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: true,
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
    defaultValue: BaseModel.sequelize.literal('CURRENT_TIMESTAMP'),
  },
  updatedAt: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: BaseModel.sequelize.literal('CURRENT_TIMESTAMP'),
  },
}

export const productOptions: BaseModelOptions = {
  modelName: 'Product',
  tableName: 'products',
  timestamps: true,
  underscored: true,
  hooks: {
    afterUpdate: updateEmptyStocks,
  },
}

interface Result {
  count: number
  rows: Product[]
}

export class Product extends BaseModel {
  static sendableAttributes = [
    'id',
    'productPatternId',
    'image',
    'color',
    'stock',
    'size',
    'price',
  ]

  static async indexByProductPatternId(params: Record<string, any>) {
    const where: Record<string, unknown> = {
      productPatternId: params.id,
    }

    try {
      const data = await Product.findAll({
        where,
      })

      return data ? parseJson(data as unknown as string) : null
    } catch (error) {
      console.error(
        '❌ Błąd przy pobieraniu produktów po id modelu z bazy:',
        error,
      )
      throw error
    }
  }

  static async multipleByIdsArray(ids: Array<string>) {
    try {
      const data = await Product.findAll({
        where: {
          id: {
            [Op.in]: ids,
          },
        },
      })

      return data
    } catch (error) {
      console.error('❌ Błąd przy pobieraniu produktów po id z bazy:', error)
      throw error
    }
  }

  static async multipleByProductPatternsIdArray(
    query: Record<string, any>,
  ): Promise<Array<Product>> {
    const { ids } = query

    console.log('ids', ids)
    const idsArray = Array.isArray(ids) ? ids : [ids]

    try {
      const data = await Product.findAll({
        where: {
          productPatternId: {
            [Op.in]: idsArray,
          },
        },
      })

      return data
    } catch (error) {
      console.error(
        '❌ Błąd przy pobieraniu produktów po id modeli z bazy:',
        error,
      )
      throw error
    }
  }

  static async findOneByColorAndSize(query: Record<string, any>) {
    const where: Record<string, unknown> = {
      productPatternId: query.product_pattern_id,
    }

    if (query.size) where.size = query.size
    if (query.color) where.color = query.color

    try {
      const data = await Product.findOne({
        where,
        attributes: ['stock'],
      })

      return data ? parseJson(data as unknown as string) : null
    } catch (error) {
      console.error('❌ Błąd przy pobieraniu produktu z bazy:', error)
      throw error
    }
  }

  static async verifyAndReserve(orderProducts: Array<OrderProduct>) {
    console.log('Product.associations:', Object.keys(Product.associations))

    let transaction
    try {
      transaction = await sequelize.transaction()
    } catch (error) {
      throw error
    }

    const ids = OrderWrapper.orderProductsIds(orderProducts)

    const dbQueryObj = {
      where: {
        id: {
          [Op.in]: ids,
        },
      },
      include: [{ model: ProductPattern, as: 'pattern' }],
      transaction,
      lock: transaction.LOCK.UPDATE,
    }

    try {
      const data: Array<any> = await Product.findAll(dbQueryObj)

      const response: any = {
        products: data,
      }

      for (const op of orderProducts) {
        const dbProduct: any = data.find(
          (p) => Number(p.id) === Number(op.product_id),
        )
        if (!dbProduct) {
          response.verificationResult = {
            result: false,
            issue: 'product_unavailable',
            problematicProductId: op.product_id,
          }
          return response
        }

        const expectedPrice = Number(
          dbProduct.price || dbProduct.pattern?.price,
        )
        if (Number(op.price) !== Number(expectedPrice)) {
          response.verificationResult = {
            result: false,
            issue: 'inconsistent_price',
            problematicProductId: op.product_id,
            dbPrice: expectedPrice,
            orderPrice: op.price,
          }
          return response
        }

        if (op.quantity > dbProduct.stock) {
          response.verificationResult = {
            result: false,
            issue: 'insufficient_quantity',
            problematicProductId: op.product_id,
            orderQuantity: op.quantity,
            dbQuantity: dbProduct.stock,
          }
          return response
        }

        //dbProduct.stock -= op.quantity
        await dbProduct.save({ transaction })
      }

      await transaction.commit()

      response.verificationResult = {
        result: true,
      }
      return response
    } catch (error) {
      if (transaction) await transaction.rollback()
      console.error('❌ Błąd przy pobieraniu produktów po id z bazy:', error)
      throw error
    }
  }
}
