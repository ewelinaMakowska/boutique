import { DataTypes } from 'sequelize'
import BaseModel from './BaseModel'

export default class Category extends BaseModel {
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
        parentId: {
          type: DataTypes.UUID,
          allowNull: true,
          field: 'parent_id',
          references: {
            model: 'categories',
            key: 'id'
          },
          onDelete: 'SET NULL',
          onUpdate: 'CASCADE'
        }
      },
      {
        modelName: 'Category',
        tableName: 'categories',
        underscored: true,
        timestamps: false
      }
    )
  }
}
