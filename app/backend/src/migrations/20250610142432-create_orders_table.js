'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('orders', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      user_id: {
        type: Sequelize.UUID,
        allowNull: true,
      },
      status: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      payment_method: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      shipping_method: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      parcel_locker_id: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      products: {
        type: Sequelize.JSON,
        allowNull: false,
      },
      total_price_at_order: {
        type: Sequelize.DECIMAL,
        allowNull: false,
      },
      payment_intent_id: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      payment_status: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      currency: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      client_comments: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      client_full_name: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      client_street: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      client_postal_code: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      client_city: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      client_country_code: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      client_phone_prefix: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      client_phone_number: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      client_email: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    })
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('orders')
  }
};
