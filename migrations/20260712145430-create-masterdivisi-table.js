"use strict";

export default {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("master_divisi", {
      id_divisi: {
        type: Sequelize.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },

      nama_divisi: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },

      kode_divisi: {
        type: Sequelize.STRING(100),
        allowNull: false,
        defaultValue: "-",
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

    await queryInterface.addIndex("master_divisi", ["kode_divisi"], {
      name: "master_divisi_unique",
      unique: true,
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("master_divisi");
  },
};
