import { DataTypes } from 'sequelize'
import BaseModel from './BaseModel'

export default class ProductOptions extends BaseModel {
  static initModel(): void {
    super.initModel(
      {
        id: {
          type: DataTypes.UUID,
          defaultValue: DataTypes.UUIDV4,
          primaryKey: true,
          allowNull: false
        },
        categoryId: {
          type: DataTypes.UUID,
          allowNull: true,
          field: 'category_id',
          references: {
            model: 'categories',
            key: 'id'
          },
          onDelete: 'SET NULL',
          onUpdate: 'CASCADE'
        },
        size: {
          type: DataTypes.STRING,
          allowNull: true
        },
        length: {
          type: DataTypes.STRING,
          allowNull: true
        },
        color: {
          type: DataTypes.STRING,
          allowNull: true
        },
        availableFilters: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'available_filters'
        },
        novelty: {
          type: DataTypes.STRING,
          allowNull: true
        },
        createdAt: {
          type: DataTypes.DATE,
          allowNull: false,
          defaultValue: BaseModel.sequelize.literal('CURRENT_TIMESTAMP')
        },
        updatedAt: {
          type: DataTypes.DATE,
          allowNull: false,
          defaultValue: BaseModel.sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
        }
      },
      {
        modelName: 'ProductOptions',
        tableName: 'product_options',
        timestamps: true,
        underscored: true
      }
    )
  }
}
