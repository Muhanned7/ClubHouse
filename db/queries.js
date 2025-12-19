const pool =require("./pool")
const bcrypt = require('bcrypt');


async function createUser(username, name, password){
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    //throw new Error("Artificial User Creation Error for Testing");
    const insertResult = await pool.query('INSERT INTO "Members" (username, password, name) values ($1,$2,$3) RETURNING id, username, password', [
        username,
        hashedPassword,
        name
    ])
    console.log(insertResult.rows[0])
    //return insertResult.rows[0]
    return insertResult.rows[0].id
}

async function findUserByUsername(username) {
    let user = await pool.query('SELECT * FROM "Members" where username= ($1)', [username])
    return user.rows[0]
}

async function findUserById(id){
    let user = await pool.query('SELECT * FROM "Members" where id = ($1)', [id])
    return user.rows[0]
}


async function confirmUser(id){
    await pool.query('UPDATE "Members" SET confirmed = true WHERE id = $1', [id])
    return null
}

async function CreateMessage(message, memberid){
    await pool.query('INSERT INTO "notes" (notes,memberid) values ($1,$2)', [message, memberid])
    return null
}

async function getMessages(LIMIT=10, OFFSET = 0){
    const query = `
    SELECT 
      "notes".notes, 
      "notes".createdat, 
      "Members".username 
    FROM "notes"
    JOIN "Members" ON "notes".memberid = "Members".id
    ORDER BY "notes".createdat DESC 
    LIMIT $1 OFFSET $2
  `;
    let messages = await pool.query(query, [LIMIT, OFFSET])
    return messages.rows
}

module.exports={
    createUser,
    findUserByUsername,
    findUserById,
    confirmUser,
    CreateMessage,
    getMessages
}