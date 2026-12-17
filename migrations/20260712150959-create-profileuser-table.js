"use strict";

export default {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("user_profile", {
      id_profile: {
        type: Sequelize.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },

      id_user: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },

      nama_lengkap: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },

      no_telp: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },

      email: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },

      jenis_kelamin: {
        type: Sequelize.STRING(10),
        allowNull: false,
      },

      alamat: Sequelize.TEXT,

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

    await queryInterface.addIndex("user_profile", ["id_user"], {
      name: "user_profile_id_user_IDX",
      unique: true,
      using: "BTREE",
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("user_profile");
  },
};
