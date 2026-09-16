"use strict";

export default {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("master_groupuker", {
      id_groupuker: {
        type: Sequelize.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },

      nama_groupuker: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },

      created_at: {
        type: Sequelize.DATE,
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
    await queryInterface.dropTable("master_groupuker");
  },
};
