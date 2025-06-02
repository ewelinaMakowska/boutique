import { DataTypes, type ModelAttributes } from 'sequelize'
import { BaseModel, type BaseModelOptions } from './BaseModel'
import { Filters } from './Filters'
import { extractSendableAttributesFromObject } from '../helpers/misc'

export const productOptionsAttributes: ModelAttributes = {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
    allowNull: false,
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
  size: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  length: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  color: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  availableFilters: {
    type: DataTypes.STRING,
    allowNull: true,
    field: 'available_filters',
  },
  novelty: {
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

export const productOptionsOptions: BaseModelOptions = {
  modelName: 'ProductOptions',
  tableName: 'product_options',
  timestamps: true,
  underscored: true,
}

export class ProductOptions extends BaseModel {
  static sendableAttributes = [
    'id',
    'categoryId',
    'size',
    'length',
    'color',
    'availableFilters',
    'novelty',
  ]

  static async findOneForCategoryId(query: Record<string, any>) {
    try {
      const result = await ProductOptions.findOne({
        where: { categoryId: Number(query.category_id) },
      })

      if (result) {
        const sendableObj = extractSendableAttributesFromObject(
          result,
          this.sendableAttributes,
        )
        return sendableObj
      }

      return null
    } catch (error) {
      console.error(
        `❌ Błąd przy pobieraniu opcji kategorii ${query.categoryId} z bazy:`,
        error,
      )
      throw error
    }
  }
}
