"use strict";

export default {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("master_jabatan", {
      id_jabatan: {
        type: Sequelize.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },

      id_bagian: {
        type: Sequelize.BIGINT,
        allowNull: false,
        defaultValue: 0,
      },

      nama_jabatan: {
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
    await queryInterface.dropTable("master_jabatan");
  },
};
