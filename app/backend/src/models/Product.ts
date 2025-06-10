import { Op, DataTypes, UUIDV4, type ModelAttributes } from 'sequelize'
import { updateEmptyStocks } from '../triggers'
import { BaseModel, type BaseModelOptions } from './BaseModel'
import { parseJson } from '../helpers/misc'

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

   static async multipleByIdsArray(query: Record<string, any>) {
    const ids = { query }
    const idsArray = Array.isArray(ids) ? ids : [ids]


    try {
      const data = await Product.findAll({
        where: {
          id: {
            [Op.in]: idsArray
          }
        }
      })

      return data ? parseJson(data as unknown as string) : null
    } catch (error) {
      console.error(
        '❌ Błąd przy pobieraniu produktów po id z bazy:',
        error,
      )
      throw error
    }
  }

  static async multipleByProductPatternsIdArray(query: Record<string, any>) {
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

      return data ? parseJson(data as unknown as string) : null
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
}
