"use strict";

export default {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("user", {
      id_user: {
        type: Sequelize.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },

      id_jabatan: {
        type: Sequelize.BIGINT,
        allowNull: false,
        defaultValue: 0,
      },

      id_unitkerja: {
        type: Sequelize.BIGINT,
        allowNull: false,
        defaultValue: 0,
      },

      username: {
        type: Sequelize.STRING(50),
        allowNull: false,
        unique: true,
      },

      pn: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },

      password: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },

      old_password: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },

      last_seen: {
        type: Sequelize.DATE,
      },

      is_active: {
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
    await queryInterface.dropTable("user");
  },
};
