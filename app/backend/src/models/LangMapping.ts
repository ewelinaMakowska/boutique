import { DataTypes } from 'sequelize'
import BaseModel from './BaseModel'

export interface LangMappingAttributes {
  id: string
  keyEng: string
  textPl: string
  createdAt: Date
  updatedAt: Date
}

export interface LangMappingCreationAttributes
  extends Omit<LangMappingAttributes, 'id' | 'createdAt' | 'updatedAt'> {}

export default class LangMapping extends BaseModel<LangMappingAttributes, LangMappingCreationAttributes> {
  static initModel(): void {
    super.initModel(
      {
        id: {
          type: DataTypes.UUID,
          defaultValue: DataTypes.UUIDV4,
          primaryKey: true,
          allowNull: false
        },
        keyEng: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'key_eng'
        },
        textPl: {
          type: DataTypes.STRING,
          allowNull: false,
          field: 'text_pl'
        },
        createdAt: {
          type: DataTypes.DATE,
          defaultValue: BaseModel.sequelize.literal('CURRENT_TIMESTAMP')
        },
        updatedAt: {
          type: DataTypes.DATE,
          defaultValue: BaseModel.sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
        }
      },
      {
        modelName: 'LangMapping',
        tableName: 'lang_mappings',
        timestamps: true,
        underscored: true
      }
    )
  }
}
