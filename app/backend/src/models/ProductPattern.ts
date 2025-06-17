import { Op, DataTypes, type ModelAttributes } from 'sequelize'
import { BaseModel, type BaseModelOptions } from './BaseModel'
import { updateEmptyStocks } from '../triggers'
import { getPaginationBasis } from '../helpers/pagination'
import { removeDuplicatesFromObjectsArrayByAttribute } from '../helpers/misc'
import {
  getSortOrder,
  getMultipleFilterCondition,
  makeRowsSendableWithSelectedAttributes,
  extractSendableAttributesFromObject,
  parseJson,
} from '../helpers/misc'
import { Product } from '../models/Product'

export const productPatternAttributes: ModelAttributes = {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
    allowNull: false,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  image: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  categoryId: {
    type: DataTypes.UUID,
    allowNull: true,
    field: 'category_id',
    references: {
      model: 'categories',
      key: 'id',
    },
    onDelete: 'SET NULL',
    onUpdate: 'CASCADE',
  },
  length: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  material: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  sizes: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  colors: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  defaultSize: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  defaultColor: {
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
  emptyStocks: {
    type: DataTypes.STRING,
    allowNull: true,
    defaultValue: '[]',
    field: 'empty_stocks',
  },
  novelty: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  },
}

export const productPatternOptions: BaseModelOptions = {
  modelName: 'ProductPattern',
  tableName: 'product_patterns',
  timestamps: true,
  underscored: true,
  hooks: {
    afterUpdate: updateEmptyStocks,
  },
}

interface Result {
  count: number
  rows: ProductPattern[]
}

export class ProductPattern extends BaseModel {
  static sendableAttributes = [
    'id',
    'name',
    'price',
    'image',
    'description',
    'categoryId',
    'length',
    'material',
    'sizes',
    'colors',
    'defaultSize',
    'defaultColor',
    'emptyStocks',
    'novelty',
  ]

  static async multipleByIdsArray(
    ids: Array<string>,
    withProducts: boolean = true,
  ) {
    try {
      const data = await ProductPattern.findAll({
        where: {
          id: {
            [Op.in]: ids,
          },
        },
      })

      console.log('patterns', data)
      if (withProducts) {
        try {
          const products: Array<Product> =
            await Product.multipleByProductPatternsIdArray({ ids })
          const productPatternsWithProducts = data.map((pp) => {
            pp['products'] = products.filter(
              (p) => (p as any).productPatternId === (pp as any).id,
            )
            return pp
          })
          console.log(
            'productPatternsWithProducts',
            productPatternsWithProducts,
          )
          return productPatternsWithProducts
        } catch (err) {
          console.log(err)
        }
      }
      return data
    } catch (error) {
      console.error(
        '❌ Błąd przy pobieraniu wzorów produktów po id z bazy:',
        error,
      )
      throw error
    }
  }

  static transformPatternsArrayToProductsArray(patternsArray: Array<any>) {
    const products = [...new Set(patternsArray.flatMap((pp) => pp.products))]
    const p: Array<any> = products.map((p) => {
      p.productPattern = patternsArray.find(
        (pp) => pp.id === p.productPatternId,
      )
      return p
    })
    const ret = removeDuplicatesFromObjectsArrayByAttribute(p)
    console.log('final products', ret)
    return ret
  }

  static transformPatternObjToSendable(obj) {
    const sendableObj: Record<string, any> =
      extractSendableAttributesFromObject(obj, this.sendableAttributes)
    const deserializedObj = {
      ...sendableObj,
      sizes: parseJson(sendableObj.sizes),
      colors: parseJson(sendableObj.colors),
    }

    return deserializedObj
  }

  static async findByIdNumber(params: Record<string, any>) {
    try {
      const result = await ProductPattern.findByPk(params.id)
      if (result) return this.transformPatternObjToSendable(result)
      return null
    } catch (error) {
      console.error('❌ Błąd przy pobieraniu modelu produktu z bazy:', error)
      throw error
    }
  }

  static async indexWithFiltersAndPagination(query: Record<string, any>) {
    const { category_id, sort, page, limit, color, length, novelty } = query

    const filters: any = []

    if (category_id) filters.push({ category_id })

    const colorCondition = getMultipleFilterCondition('colors', color)
    if (colorCondition) filters.push(colorCondition)

    const lengthCondition = getMultipleFilterCondition('length', length)
    if (lengthCondition) filters.push(lengthCondition)

    if (novelty === 'true') {
      filters.push({ novelty: true })
      filters.push({ emptyStocks: 0 })
    }

    const where: any = filters.length ? { [Op.and]: filters } : {}

    const { offset, pageSize, pageNumber } = getPaginationBasis(page, limit)
    const order = getSortOrder(sort)

    const options = {
      where,
      limit: pageSize,
      offset,
      order,
    }

    try {
      const result: Result = await ProductPattern.findAndCountAll(options)
      const sendableRows = makeRowsSendableWithSelectedAttributes(
        result.rows,
        this.sendableAttributes,
      )

      return {
        rows: sendableRows,
        count: result.count,
        page: pageNumber,
        pageSize,
      }
    } catch (error) {
      console.error('❌ Błąd przy pobieraniu produktów z bazy:', error)
      throw error
    }
  }

  static async productsDetails(query: Record<string, any>) {
    const { ids } = query

    const idsArray = Array.isArray(ids) ? ids : [ids]

    try {
      const result = await ProductPattern.findAll({
        where: {
          id: {
            [Op.in]: idsArray,
          },
        },
      })

      const details = await Product.multipleByProductPatternsIdArray({ ids })

      const sendableRows = makeRowsSendableWithSelectedAttributes(
        result,
        this.sendableAttributes,
      )
      const sendableDetails = makeRowsSendableWithSelectedAttributes(
        details as any,
        Product.sendableAttributes,
      )

      const ret = sendableRows.map((productPattern) => {
        return {
          productPattern: productPattern,
          products: sendableDetails.filter(
            (product) => product.productPatternId === productPattern.id,
          ),
        }
      })

      return {
        rows: ret,
      }
    } catch (error) {
      console.error(
        '❌ Błąd przy pobieraniu szczegółów produktów z bazy:',
        error,
      )
      throw error
    }
  }
}
