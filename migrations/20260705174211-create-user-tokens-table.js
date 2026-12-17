"use strict";

export default {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("users_tokens", {
      id_token: {
        type: Sequelize.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },

      user_id: {
        type: Sequelize.BIGINT,
        references: {
          model: "user",
          key: "id_user",
        },
        onDelete: "CASCADE",
      },

      token: {
        type: Sequelize.TEXT,
      },

      refresh_token: {
        type: Sequelize.TEXT,
      },

      device: {
        type: Sequelize.STRING(100),
      },

      expired_at: Sequelize.DATE,

      created_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },

      created_by: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },

      updated_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },

      updated_by: {
        type: Sequelize.STRING(255),
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("users_tokens");
  },
};
