import GroupUkerModel from "../../models/GroupUker/GroupUkerModel.js";

async function getAllGroupUker() {
  return await GroupUkerModel.getAllGroupUker();
}

async function addGroupUker(data) {
  return await GroupUkerModel.addGroupUker(data);
}

export default {
  getAllGroupUker,
  addGroupUker,
};
