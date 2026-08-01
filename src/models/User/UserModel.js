import db from "../../config/database.js";
import deleteRecord from "../../helper/deleteRecord.js";
import fetchRecord from "../../helper/fetchRecords.js";
import fetchRow from "../../helper/fetchRow.js";
import insertRecord from "../../helper/insertRecord.js";

async function login(username) {
  const Auth = fetchRow({
    table: "v_MasterUser",
    where: {
      username: username,
      is_active: 1,
    },
  });

  return Auth;
}

async function getAllUser() {
  const menu = await fetchRecord({
    table: "v_MasterUser",
    orderBy: "pn ASC",
  });

  return menu;
}

export default {
  login,
  getAllUser,
};
