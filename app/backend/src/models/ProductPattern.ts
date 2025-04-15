import { DataTypes } from 'sequelize'
import BaseModel from './BaseModel'

export default class ProductPattern extends BaseModel {
  static initModel(): void {
    super.initModel(
      {
        id: {
          type: DataTypes.UUID,
          defaultValue: DataTypes.UUIDV4,
          primaryKey: true,
          allowNull: false
        },
        name: {
          type: DataTypes.STRING,
          allowNull: false
        },
        price: {
          type: DataTypes.DECIMAL(10, 2),
          allowNull: false
        },
        image: {
          type: DataTypes.STRING,
          allowNull: true
        },
        description: {
          type: DataTypes.TEXT,
          allowNull: true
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
        length: {
          type: DataTypes.STRING,
          allowNull: true
        },
        material: {
          type: DataTypes.STRING,
          allowNull: true
        },
        sizes: {
          type: DataTypes.STRING,
          allowNull: true
        },
        colors: {
          type: DataTypes.STRING,
          allowNull: true
        },
        default_size: {
          type: DataTypes.STRING,
          allowNull: false
        },
        default_color: {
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
        },
        emptyStocks: {
          type: DataTypes.STRING,
          allowNull: true,
          defaultValue: '[]',
          field: 'empty_stocks'
        },
        novelty: {
          type: DataTypes.BOOLEAN,
          allowNull: false,
          defaultValue: false
        }
      },
      {
        modelName: 'ProductPattern',
        tableName: 'product_patterns',
        timestamps: true,
        underscored: true
      }
    )
  }
}