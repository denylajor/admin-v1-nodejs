"use strict";

export default {
  async up(queryInterface) {
    await queryInterface.sequelize.query(`
      CREATE OR REPLACE VIEW v_masterbagian AS
      SELECT
        a.id_bagian AS id_bagian,
        a.id_divisi AS id_divisi,
        a.nama_bagian AS nama_bagian,
        b.nama_divisi AS nama_divisi,
        a.created_at AS created_at,
        a.created_by AS created_by,
        a.updated_at AS updated_at,
        a.updated_by AS updated_by
      FROM master_bagian a
      LEFT JOIN master_divisi b ON a.id_divisi = b.id_divisi
    `);

    await queryInterface.sequelize.query(`
      CREATE OR REPLACE VIEW v_masterjabatan AS
      SELECT
        a.id_jabatan AS id_jabatan,
        a.id_bagian AS id_bagian,
        b.id_divisi AS id_divisi,
        c.nama_divisi AS nama_divisi,
        b.nama_bagian AS nama_bagian,
        a.nama_jabatan AS nama_jabatan,
        a.created_at AS created_at,
        a.created_by AS created_by,
        a.updated_at AS updated_at,
        a.updated_by AS updated_by
      FROM master_jabatan a
      LEFT JOIN master_bagian b ON a.id_bagian = b.id_bagian
      LEFT JOIN master_divisi c ON b.id_divisi = c.id_divisi
    `);

    await queryInterface.sequelize.query(`
      CREATE OR REPLACE VIEW v_mastermenu AS
      SELECT
        a.id_menu AS id_menu,
        a.nama_menu AS nama_menu,
        a.parent_id AS parent_id,
        a.url_menu AS url_menu,
        IFNULL(b.nama_menu, '-') AS parent_menu,
        a.sort_order AS sort_order,
        a.show_menu AS show_menu,
        a.created_at AS created_at,
        a.created_by AS created_by,
        a.updated_at AS updated_at,
        a.updated_by AS updated_by
      FROM menu a
      LEFT JOIN menu b ON a.parent_id = b.id_menu
    `);

    await queryInterface.sequelize.query(`
      CREATE OR REPLACE VIEW v_masterunitkerja AS
      SELECT
        a.id_unitkerja AS id_unitkerja,
        a.id_groupuker AS id_groupuker,
        b.nama_groupuker AS nama_groupuker,
        a.nama_unitkerja AS nama_unitkerja,
        a.kode_unitkerja AS kode_unitkerja,
        a.created_at AS created_at,
        a.created_by AS created_by,
        b.updated_at AS updated_at,
        b.updated_by AS updated_by
      FROM master_unitkerja a
      JOIN master_groupuker b ON a.id_groupuker = b.id_groupuker
    `);

    await queryInterface.sequelize.query(`
      CREATE OR REPLACE VIEW v_masteruser AS
      SELECT
        a.id_user AS id_user,
        a.id_jabatan AS id_jabatan,
        a.id_unitkerja AS id_unitkerja,
        f.nama_lengkap AS nama_lengkap,
        a.username AS username,
        a.pn AS pn,
        a.password AS password,
        a.old_password AS old_password,
        f.email AS email,
        f.no_telp AS no_telp,
        f.jenis_kelamin AS jenis_kelamin,
        f.alamat AS alamat,
        d.nama_divisi AS nama_divisi,
        c.nama_bagian AS nama_bagian,
        b.nama_jabatan AS nama_jabatan,
        e.nama_unitkerja AS nama_unitkerja,
        g.nama_groupuker AS nama_groupuker,
        e.kode_unitkerja AS kode_unitkerja,
        a.is_active AS is_active,
        a.last_seen AS last_seen,
        a.created_at AS created_at,
        a.created_by AS created_by,
        a.updated_at AS updated_at,
        a.updated_by AS updated_by
      FROM user a
      JOIN master_jabatan b ON a.id_jabatan = b.id_jabatan
      JOIN master_bagian c ON b.id_bagian = c.id_bagian
      JOIN master_divisi d ON c.id_divisi = d.id_divisi
      JOIN master_unitkerja e ON a.id_unitkerja = e.id_unitkerja
      LEFT JOIN user_profile f ON a.id_user = f.id_user
      JOIN master_groupuker g ON e.id_groupuker = g.id_groupuker
    `);

    await queryInterface.sequelize.query(`
      CREATE OR REPLACE VIEW v_permissionuser AS
      SELECT
        a.id_menu AS id_menu,
        b.id_permission AS id_permission,
        b.id_jabatan AS id_jabatan,
        IFNULL(c.nama_menu, '-') AS parentMenu,
        a.nama_menu AS nama_menu,
        a.url_menu AS url_menu,
        a.parent_id AS parent_id,
        a.sort_order AS sort_order,
        b.perm_view AS perm_view,
        b.perm_insert AS perm_insert,
        b.perm_update AS perm_update,
        b.perm_delete AS perm_delete,
        b.perm_approv AS perm_approv,
        a.show_menu AS show_menu,
        a.created_at AS created_at,
        a.created_by AS created_by,
        a.updated_at AS updated_at,
        a.updated_by AS updated_by
      FROM menu a
      LEFT JOIN role_permission b ON a.id_menu = b.id_menu
      LEFT JOIN menu c ON a.parent_id = c.id_menu
    `);
  },

  async down(queryInterface) {
    await queryInterface.sequelize.query("DROP VIEW IF EXISTS v_permissionuser");
    await queryInterface.sequelize.query("DROP VIEW IF EXISTS v_masteruser");
    await queryInterface.sequelize.query("DROP VIEW IF EXISTS v_masterunitkerja");
    await queryInterface.sequelize.query("DROP VIEW IF EXISTS v_mastermenu");
    await queryInterface.sequelize.query("DROP VIEW IF EXISTS v_masterjabatan");
    await queryInterface.sequelize.query("DROP VIEW IF EXISTS v_masterbagian");
  },
};
