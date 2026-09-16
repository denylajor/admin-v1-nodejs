"use strict";

export default {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("role_permission", {
      id_permission: {
        type: Sequelize.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },

      id_jabatan: {
        type: Sequelize.BIGINT,
        allowNull: false,
        defaultValue: 0,
      },

      id_menu: {
        type: Sequelize.BIGINT,
        allowNull: false,
        defaultValue: 0,
      },

      perm_view: {
        type: Sequelize.BIGINT,
        allowNull: false,
        defaultValue: 0,
      },

      perm_insert: {
        type: Sequelize.BIGINT,
        allowNull: false,
        defaultValue: 0,
      },

      perm_update: {
        type: Sequelize.BIGINT,
        allowNull: false,
        defaultValue: 0,
      },

      perm_delete: {
        type: Sequelize.BIGINT,
        allowNull: false,
        defaultValue: 0,
      },

      perm_approv: {
        type: Sequelize.BIGINT,
        allowNull: false,
        defaultValue: 0,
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
    await queryInterface.dropTable("role_permission");
  },
};
