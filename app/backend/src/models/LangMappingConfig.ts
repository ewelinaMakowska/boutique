import { DataTypes, UUIDV4, type ModelAttributes } from 'sequelize'
import BaseModel from './BaseModel'
import type { BaseModelOptions } from './BaseModel'

export const langMappingAttributes: ModelAttributes = {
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
}

export const langMappingOptions: BaseModelOptions = {
  modelName: 'LangMapping',
  tableName: 'lang_mappings',
  timestamps: true,
  underscored: true
}

export class LangMapping extends BaseModel {}