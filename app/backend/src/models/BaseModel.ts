import { Model, ModelAttributes, InitOptions, Sequelize } from 'sequelize'
import sequelizeInstance from '../config/database'

interface DBIndex {
  name?: string
  unique?: boolean
  using?: string // np. 'BTREE', 'HASH'
  fields: (string | { name: string; length?: number; order?: 'ASC' | 'DESC' })[]
}

export type ModelHookFunction = (...args: any[]) => void

export interface DBHooks {
  beforeCreate?: ModelHookFunction
  afterCreate?: ModelHookFunction
  beforeUpdate?: ModelHookFunction
  afterUpdate?: ModelHookFunction
  beforeDestroy?: ModelHookFunction
  afterDestroy?: ModelHookFunction
  beforeSave?: ModelHookFunction
  afterSave?: ModelHookFunction
}

export type DBScopes = {
  [scopeName: string]: object | ((...args: any[]) => object)
}

export interface BaseModelOptions extends Omit<InitOptions, 'sequelize' | 'modelName'> {
  tableName: string
  timestamps: boolean
  underscored: boolean
  paranoid?: boolean
  indexes?: DBIndex[]
  hooks?: DBHooks
  scopes?: DBScopes
}

export default abstract class BaseModel<
  TAttributes extends {} = any,
  TCreationAttributes extends {} = TAttributes
> extends Model<TAttributes, TCreationAttributes> {
  static sequelize: Sequelize = sequelizeInstance

  static initModel(
    attributes: ModelAttributes,
    options: BaseModelOptions
  ) {
    return super.init(attributes, {
      sequelize: this.sequelize,
      modelName: this.name,
      ...options
    })
  }

  toJSON(): Record<string, unknown>  {
    const attributes = { ...this.get({ plain: true }) as any }
    delete attributes.createdAt
    delete attributes.updatedAt
    return attributes
  }
}
