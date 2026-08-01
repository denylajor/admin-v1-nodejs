"use strict";

export default {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("logs", {
      id_log: {
        type: Sequelize.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },

      user_id: {
        type: Sequelize.BIGINT,
        references: {
          model: "users",
          key: "id_user",
        },
      },

      action: Sequelize.STRING(100),

      description: Sequelize.TEXT,

      ip_address: Sequelize.STRING(50),

      created_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("logs");
  },
};
