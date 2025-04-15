const { Model } = require('sequelize')
const sequelizeInstance = require('../config/database')

interface DBIndex {
  name?: string
  unique?: boolean
  using?: string// np. 'BTREE', 'HASH'
  fields: (string | { name: string; length?: number; order?: 'ASC' | 'DESC' })[]
}

export type ModelHookFunction = (...args: any[]) => void

export interface DBHooks {
  beforeCreate?: ModelHookFunction;
  afterCreate?: ModelHookFunction;
  beforeUpdate?: ModelHookFunction
  afterUpdate?: ModelHookFunction
  beforeDestroy?: ModelHookFunction
  afterDestroy?: ModelHookFunction
  beforeSave?: ModelHookFunction
  afterSave?: ModelHookFunction
  //possible to add more hooks (from Sequelize docs)
}

export type DBScopes = {
  [scopeName: string]: object | ((...args: any[]) => object)
}

interface Options {
  modelName: string,
  tableName: string,
  timestamps: boolean,
  underscored: boolean,
  paranoid?: boolean, //if true adds deletedAt and uses soft delete
  indexes?: DBIndex[]
  hooks?: DBHooks
  scopes?: DBScopes
}

export default abstract class BaseModel extends Model {
  static sequelize = sequelizeInstance

  static initModel(attributes: Record<string, unknown>, options: Options) {
    const base = {
      modelName: options.modelName,
      sequelize: this.sequelize,
      timestamps: options.timestamps,
      underscored: options.underscored
    }

    return super.init(attributes, { ...base, ...options })
  }

  toJSON() {
    const attributes = { ...this.get({ plain: true }) }
    delete attributes.createdAt
    delete attributes.updatedAt
    return attributes
  }
}