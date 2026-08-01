"use strict";

export default {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("master_unitkerja", {
      id_unitkerja: {
        type: Sequelize.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },

      nama_unitkerja: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },

      group_unitkerja: {
        type: Sequelize.BIGINT(5),
        allowNull: false,
        defaultValue: 1,
      },

      kode_unitkerja: {
        type: Sequelize.STRING(10),
        allowNull: false,
      },

      created_at: {
        type: Sequelize.DATE,
      },

      created_by: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },

      update_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },

      updated_by: {
        type: Sequelize.STRING(255),
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("master_unitkerja");
  },
};
