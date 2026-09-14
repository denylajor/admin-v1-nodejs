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
    const PermissionUserSetting =
      await PermissionService.PermissionUserSetting();

    const responseData = await Promise.all(
      PermissionUserSetting.map(async (item) => {
        const children = await PermissionService.getPermissionChildMenu(
          item.id_menu,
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

export default {
  getAllMenuByUser,
  getPermissionParentMenu,
  PermissionUserSetting,
};
