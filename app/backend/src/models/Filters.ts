import { DataTypes, type ModelAttributes } from 'sequelize'
import { BaseModel, type BaseModelOptions } from './BaseModel'
import { makeRowsSendableWithSelectedAttributes, extractSendableAttributesFromObject, parseArray } from '../helpers/misc'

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
  possibleValues: {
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

export class Filters extends BaseModel {
  static sendableAttributes = ['id', 'name', 'possibleValues', 'handler']
  static availableNames = ['color', 'length', 'size', 'material', 'novelty']

  static async getById (query: Record<string, any>) {
    try {
      const result = await Filters.findByPk(query.filterId)
      if (result) {
        const sendableObj = extractSendableAttributesFromObject(result, this.sendableAttributes)
        return sendableObj
      }

      return null
    } catch (error) {
      console.error(`❌ Błąd przy pobieraniu filtra ${query.filterId} z bazy:`, error)
      throw error
    }
  }

  static async index (query: Record<string, unknown>) {
    const {
      id,
      name
    } = query
    
    console.log('INDEX ACTION QUERY', query)
    const whereClauseObj: Record<string, unknown> = {}
    if (id) whereClauseObj.id = parseArray(id as string | Array<string>)
    if (name) whereClauseObj.name = parseArray(name as string | Array<string>)

    try {
      const result: Filters[] = await Filters.findAll({ where: whereClauseObj })
      const sendableRows = makeRowsSendableWithSelectedAttributes(result, this.sendableAttributes)
  
      return { rows: sendableRows }
    } catch (error) {
      console.error("❌ Błąd przy pobieraniu filtrów z bazy:", error)
      throw error
    }
  }
}
