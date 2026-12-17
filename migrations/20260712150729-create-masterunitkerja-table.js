"use strict";

export default {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("master_unitkerja", {
      id_unitkerja: {
        type: Sequelize.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },

      id_groupuker: {
        type: Sequelize.BIGINT,
        allowNull: false,
        defaultValue: 1,
      },

      nama_unitkerja: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },

      kode_unitkerja: {
        type: Sequelize.STRING(100),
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

    await queryInterface.addIndex("master_unitkerja", ["kode_unitkerja"], {
      name: "master_unitkerja_unique",
      unique: true,
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("master_unitkerja");
  },
};
