import { DataTypes, type ModelAttributes } from 'sequelize'
import { BaseModel, type BaseModelOptions } from './BaseModel'
import { extractSendableAttributesFromObject } from '../helpers/misc'

export const langMappingAttributes: ModelAttributes = {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
    allowNull: false,
  },
  keyEng: {
    type: DataTypes.STRING,
    allowNull: true,
    field: 'key_eng',
  },
  textPl: {
    type: DataTypes.STRING,
    allowNull: false,
    field: 'text_pl',
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: BaseModel.sequelize.literal('CURRENT_TIMESTAMP'),
  },
  updatedAt: {
    type: DataTypes.DATE,
    defaultValue: BaseModel.sequelize.literal('CURRENT_TIMESTAMP'),
  },
}

export const langMappingOptions: BaseModelOptions = {
  modelName: 'LangMapping',
  tableName: 'lang_mappings',
  timestamps: true,
  underscored: true,
}

export class LangMapping extends BaseModel {
  static sendableAttributes = ['id', 'keyEng', 'textPl']

  static async index() {
    try {
      const result = await LangMapping.findAll()
      if (result) {
        const sendableArray = result.map((obj) =>
          extractSendableAttributesFromObject(obj, this.sendableAttributes),
        )
        return sendableArray
      }

      return null
    } catch (error) {
      console.error(`❌ Błąd przy pobieraniu słownika z bazy:`, error)
      throw error
    }
  }
}
