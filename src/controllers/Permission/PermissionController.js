import PermissionService from "../../services/Permission/PermissionService.js";

async function getAllMenuByUser(req, res) {
  try {
    const { id } = req.params;
    const data = await PermissionService.getAllMenuByUser(id);

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data Menu Berhasil Di Dapatkan",
      data: data,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      responseCode: 500,
      responseMessage: "Internal Server Error " + err.message,
      data: null,
    });
  }
}

async function getPermissionParentMenu(req, res) {
  try {
    const { id } = req.params;
    const getPermissionParentMenu =
      await PermissionService.getPermissionParentMenu(id);

    const responseData = await Promise.all(
      getPermissionParentMenu.map(async (item) => {
        const children = await PermissionService.getPermissionChildMenu(
          item.id_menu,
          id,
        );

        return {
          id_menu: item.id_menu,
          parent_id: item.parent_id,
          nama_menu: item.nama_menu,
          url_menu: item.url_menu,
          perm_view: item.perm_view,
          children: children.map((child) => ({
            id_menu: child.id_menu,
            parent_id: child.parent_id,
            nama_menu: child.nama_menu,
            url_menu: child.url_menu,
            perm_view: child.perm_view,
            perm_insert: child.perm_insert,
            perm_update: child.perm_update,
            perm_edit: child.perm_edit,
            perm_delete: child.perm_delete,
            perm_approv: child.perm_approv,
          })),
        };
      }),
    );

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data Menu Berhasil Di Dapatkan",
      data: responseData,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      responseCode: 500,
      responseMessage: "Internal Server Error " + err.message,
      data: null,
    });
  }
}

async function PermissionUserSetting(req, res) {
  try {
    const { idJabatan } = req.params;
    const PermissionUserSetting =
      await PermissionService.PermissionUserSetting(idJabatan);

    const responseData = await Promise.all(
      PermissionUserSetting.map(async (item) => {
        const children = await PermissionService.getAllChildMenu(
          item.id_menu,
          idJabatan,
        );

        return {
          id_menu: item.id_menu,
          parent_id: item.parent_id,
          nama_menu: item.parentMenu,
          url_menu: item.url_menu,
          perm_view: item.perm_view,
          perm_insert: item.perm_insert,
          perm_update: item.perm_update,
          perm_delete: item.perm_delete,
          perm_approv: item.perm_approv,
          children: children.map((child) => ({
            id_menu: child.id_menu,
            parent_id: child.parent_id,
            nama_menu: child.childMenu,
            url_menu: child.url_menu,
            perm_view: child.perm_view,
            perm_insert: child.perm_insert,
            perm_update: child.perm_update,
            perm_delete: child.perm_delete,
            perm_approv: child.perm_approv,
          })),
        };
      }),
    );

    res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Data Menu Berhasil Di Dapatkan",
      data: responseData,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      responseCode: 500,
      responseMessage: "Internal Server Error " + err.message,
      data: null,
    });
  }
}

async function updatePermissionUser(req, res) {
  try {
    const { idJabatan } = req.params;
    const { data, date, user } = req.body;

    if (!idJabatan || !Array.isArray(data)) {
      return res.status(400).json({
        success: false,
        responseCode: 400,
        responseMessage: "Data tidak valid",
      });
    }

    const dataInsert = [];
    for (const val of data) {
      const cekPermission = await PermissionService.cekPermissionUser(
        idJabatan,
        val.id_menu,
      );

      if (cekPermission == 0) {
        dataInsert.push({
          id_jabatan: idJabatan,
          id_menu: val.id_menu,
          perm_view: val.perm_view,
          perm_insert: val.perm_insert,
          perm_update: val.perm_update,
          perm_delete: val.perm_delete,
          perm_approv: val.perm_approv,
          created_at: date,
          created_by: user,
        });
      } else {
        await PermissionService.updatePermissionUser(
          idJabatan,
          val.id_menu,
          val,
          user,
        );
      }
    }

    if (dataInsert.length > 0) {
      await PermissionService.insertPermissionuser(dataInsert);
    }

    return res.status(200).json({
      success: true,
      responseCode: 200,
      responseMessage: "Role Permission Berhasil Diupdate",
    });
  } catch (err) {
    console.error("updatePermissionUser error:", err);
    return res.status(500).json({
      success: false,
      responseCode: 500,
      responseMessage: "Internal Server Error",
    });
  }
}

export default {
  getAllMenuByUser,
  getPermissionParentMenu,
  PermissionUserSetting,
  updatePermissionUser,
};
