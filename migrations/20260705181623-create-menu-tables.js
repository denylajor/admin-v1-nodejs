"use strict";

export default {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("menu", {
      id_menu: {
        type: Sequelize.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },

      nama_menu: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },

      url_menu: {
        type: Sequelize.STRING(50),
        allowNull: false,
        defaultValue: "#",
      },

      parent_id: {
        type: Sequelize.BIGINT,
        allowNull: false,
        defaultValue: 0,
      },

      sort_order: {
        type: Sequelize.BIGINT,
        allowNull: false,
        defaultValue: 0,
      },

      show_menu: {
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

    await queryInterface.addIndex("menu", ["url_menu", "show_menu", "sort_order"], {
      name: "idx_menu_url_show_sort",
    });

    await queryInterface.addIndex("menu", ["url_menu"], {
      name: "menu_url_menu_IDX",
      using: "BTREE",
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("menu");
  },
};
