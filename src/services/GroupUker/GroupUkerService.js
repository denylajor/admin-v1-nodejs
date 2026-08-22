import GroupUkerModel from "../../models/GroupUker/GroupUkerModel.js";

async function getAllGroupUker() {
  return await GroupUkerModel.getAllGroupUker();
}

async function addGroupUker(data) {
  return await GroupUkerModel.addGroupUker(data);
}

async function getGroupUkerbyId(id) {
  return await GroupUkerModel.getGroupUkerbyId(id);
}

async function updatedGroupUker(id, data) {
  return await GroupUkerModel.updatedGroupUker(id, data);
}

async function deleteGroupUker(id) {
  return await GroupUkerModel.deleteGroupUker(id);
}

export default {
  getAllGroupUker,
  addGroupUker,
  getGroupUkerbyId,
  updatedGroupUker,
  deleteGroupUker,
};
