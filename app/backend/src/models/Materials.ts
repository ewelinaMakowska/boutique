import { DataTypes } from 'sequelize'
import BaseModel from './BaseModel'

export default class Materials extends BaseModel {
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
          allowNull: true
        },
        dominant_material: {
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
        modelName: 'Materials',
        tableName: 'materials',
        timestamps: true,
        underscored: true
      }
    )
  }
}
