const sql = require('../config/db');

const createUser = async (
  full_name,
  email,
  phone,
  password_hash
) => {

  const result = await sql`

    INSERT INTO users
    (
      full_name,
      email,
      phone,
      password_hash
    )

    VALUES
    (
      ${full_name},
      ${email},
      ${phone},
      ${password_hash}
    )

    RETURNING *;
  `;

  return result[0];
};

const findUserByEmail = async (email) => {

  const result = await sql`

    SELECT *
    FROM users
    WHERE email = ${email};

  `;

  return result[0];
};

module.exports = {
  createUser,
  findUserByEmail
};