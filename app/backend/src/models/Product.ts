import { DataTypes, UUIDV4 } from 'sequelize'
import BaseModel from './BaseModel'
import { updateEmptyStocks } from '../triggers'

export default class Product extends BaseModel {
  static initModel(): void {
    super.initModel(
      {
        id: {
          type: DataTypes.UUID,
          defaultValue: UUIDV4,
          primaryKey: true,
          allowNull: false,
        },
        productPatternId: {
          type: DataTypes.UUID,
          allowNull: true,
          field: 'product_pattern_id'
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
          defaultValue: BaseModel.sequelize.literal('CURRENT_TIMESTAMP')
        },
        updatedAt: {
          type: DataTypes.DATE,
          allowNull: false,
          defaultValue: BaseModel.sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
        }
      },
      {
        modelName: 'Product',
        tableName: 'products',
        timestamps: true,
        underscored: true,
        hooks: {
          afterUpdate: updateEmptyStocks
        }
      }
    )
  }
}
