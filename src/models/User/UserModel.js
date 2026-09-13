import bcrypt from "bcrypt";
import pool from "../../config/database.js";
import db from "../../config/database.js";
import deleteRecord from "../../helper/deleteRecord.js";
import fetchRecord from "../../helper/fetchRecords.js";
import fetchRow from "../../helper/fetchRow.js";
import insertRecord from "../../helper/insertRecord.js";
import updateRecord from "../../helper/updateRecord.js";
import { v4 as uuidv4 } from "uuid";

// async function createToken({ token, userId, namaUser, device }) {
//   const refreshToken = uuidv4();
//   const now = new Date();
//   const expiredAt = new Date(now.getTime() + 1 * 60 * 1000);
//   // const expiredAt = new Date(now.getTime() + 24 * 60 * 60 * 1000);

//   await insertRecord("users_tokens", {
//     user_id: userId,
//     token: token,
//     device: device,
//     expired_at: expiredAt,
//     created_at: now,
//     created_by: namaUser,
//   });

//   return refreshToken;
// }

// async function findActiveByUserId(userId) {
//   const [rows] = await db.query(
//     `SELECT * FROM users_tokens WHERE user_id = ? AND expired_at > NOW()`,
//     [userId],
//   );
//   return rows; // array, bisa lebih dari satu device
// }

// async function deleteTokenByUserId(userId) {
//   return await deleteRecord("users_token", { user_id: userId });
// }

// async function findByToken(token) {
//   return await fetchRow({
//     table: "users_tokens",
//     where: {
//       token: token,
//     },
//   });
// }
const SALT_ROUNDS = 10;

async function login(username) {
  const Auth = fetchRow({
    table: "v_masteruser",
    where: {
      username: username,
      is_active: 1,
    },
  });

  return Auth;
}

async function getMasterUserById(id) {
  return await fetchRow({
    table: "v_masteruser",
    select:
      "id_user,id_jabatan,id_unitkerja,nama_lengkap,username,pn,no_telp,email,jenis_kelamin,alamat,nama_divisi,nama_bagian,nama_jabatan,nama_unitkerja,nama_groupuker",
    where: {
      id_user: id,
    },
  });
}

async function getAllUser() {
  const menu = await fetchRecord({
    table: "v_masteruser",
    select:
      "id_user,nama_lengkap,username,pn,nama_divisi,nama_bagian,nama_jabatan,nama_unitkerja,nama_groupuker,kode_unitkerja,is_active",
    orderBy: "nama_lengkap ASC",
  });

  return menu;
}

async function addMasterUser(data) {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const addUser = await insertRecord(
      "user",
      {
        id_jabatan: data.idJabatan,
        id_unitkerja: data.idUnitKerja,
        username: data.username,
        password: await bcrypt.hash(data.password, SALT_ROUNDS),
        pn: data.pn,
        created_by: data.createdBy,
        created_at: data.createdAt,
      },
      connection,
    );

    await insertRecord(
      "user_profile",
      {
        id_user: addUser.insertId,
        nama_lengkap: data.namaLengkap,
        email: data.email,
        no_telp: data.noTelp,
        jenis_kelamin: data.jenisKelamin,
        alamat: data.alamat,
        created_by: data.createdBy,
        created_at: data.createdAt,
      },
      connection,
    );

    await connection.commit();
    return true;
  } catch (err) {
    await connection.rollback();
    throw err;
  } finally {
    connection.release();
  }
}

async function updateMasterUser(id, data) {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    const userData = {
      id_jabatan: data.idJabatan,
      id_unitkerja: data.idUnitKerja,
      username: data.username,
      pn: data.pn,
      updated_by: data.updatedBy,
    };

    if (data.password) {
      userData.password = await bcrypt.hash(data.password, SALT_ROUNDS);
    }

    await updateRecord("user", userData, { id_user: id }, connection);

    await updateRecord(
      "user_profile",
      {
        nama_lengkap: data.namaLengkap,
        email: data.email,
        no_telp: data.noTelp,
        jenis_kelamin: data.jenisKelamin,
        alamat: data.alamat,
      },
      { id_user: id },
      connection,
    );

    await connection.commit();
    return true;
  } catch (err) {
    await connection.rollback();
    throw err;
  } finally {
    connection.release();
  }
}

async function cekUsername(username) {
  return await fetchRow({
    table: "user",
    where: {
      username: username,
    },
  });
}

async function deleteUser(id) {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    await deleteRecord(
      "user",
      {
        id_user: id,
      },
      connection,
    );

    await deleteRecord(
      "user_profile",
      {
        id_user: id,
      },
      connection,
    );

    await connection.commit();
    return true;
  } catch (err) {
    await connection.rollback();
    throw err;
  } finally {
    connection.release();
  }
}

async function isActive(id, data) {
  const response = await updateRecord(
    "user",
    {
      is_active: data.flag == 0 ? 1 : 0,
      updated_by: data.updatedBy,
    },
    {
      id_user: id,
    },
  );
  return response;
}

export default {
  // createToken,
  // deleteTokenByUserId,
  // findActiveByUserId,
  // findByToken,
  login,
  getAllUser,
  getMasterUserById,
  addMasterUser,
  updateMasterUser,
  cekUsername,
  deleteUser,
  isActive,
};
