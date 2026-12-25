const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
dotenv.config();

async function getAllUsers() {
    try {

        const db = await mysql.createConnection(
            {
                host: process.env.DB_HOST,
                port: process.env.DB_PORT || 3306,
                user: process.env.DB_USER,
                password: process.env.DB_PASSWORD,
                database: process.env.DB_NAME
            }
        )

        const [rows, cols] = await db.execute("SELECT * FROM users")
        console.table(rows)
        await db.end()

    } catch (err) {
        console.log("Error:", err.message)
    }


}

getAllUsers()



async function getUserById(user_Id) {
    try {

        const db = await mysql.createConnection(
            {
                host: process.env.DB_HOST,
                port: process.env.DB_PORT || 3306,
                user: process.env.DB_USER,
                password: process.env.DB_PASSWORD,
                database: process.env.DB_NAME
            }
        )

        const [rows] = await db.execute("SELECT * FROM users WHERE user_Id =?", [user_Id])

        console.table(rows)
        await db.end()

    } catch (err) {
        console.log("Error:", err.message)
    }


}

getUserById(1)

async function getUserByEmail(email) {
    try {

        const db = await mysql.createConnection(
            {
                host: process.env.DB_HOST,
                port: process.env.DB_PORT || 3306,
                user: process.env.DB_USER,
                password: process.env.DB_PASSWORD,
                database: process.env.DB_NAME
            }
        )

        const [rows] = await db.execute("SELECT * FROM users WHERE email =? ", [email])

        console.table(rows)
        await db.end()

    } catch (err) {
        console.log("Error:", err.message)
    }


}
//  getUserByEmail("sneha@gmail.com")


async function createUser(name, email, password, phone, designation, role) {
    try {

        const db = await mysql.createConnection(
            {
                host: process.env.DB_HOST,
                port: process.env.DB_PORT || 3306,
                user: process.env.DB_USER,
                password: process.env.DB_PASSWORD,
                database: process.env.DB_NAME
            }
        )

        const [rows] = await db.execute("INSERT INTO users (name, email, password_hash, phone, designation, role) VALUES (?, ?, ?, ?, ?, ?)",
            [name, email, password, phone, designation, role])

        console.table(rows)
        await db.end()

    } catch (err) {
        console.log("Error:", err.message)
    }


}
//  createUser(
//         "Sneha Patil",
//         "snehaP@gmail.com",
//         "sneha123",
//         "9876543210",
//         "Coordinator",
//         "coordinator"
//  )

async function updateUser(userId, name, phone, designation) {
    try {

        const db = await mysql.createConnection(
            {
                host: process.env.DB_HOST,
                port: process.env.DB_PORT || 3306,
                user: process.env.DB_USER,
                password: process.env.DB_PASSWORD,
                database: process.env.DB_NAME
            }
        )

        const [rows] = await db.execute(
            "UPDATE users SET name=?, phone=?, designation=? WHERE user_id=?",
            [name, phone, designation, userId]
        )

        console.log("Affected Rows:", rows.affectedRows)
        await db.end()

        return rows.affectedRows;

    } catch (err) {
        console.log("Error:", err.message)
    }


}

updateUser(
    2,
    "Ankita kulkarni",
    "9876553210",
    "Coordinator"
)

async function updateUserStatus(userId, status) {
    try{

        const db= await mysql.createConnection(
            {
                host:process.env.DB_HOST,
                port:process.env.DB_PORT || 3306,
                user:process.env.DB_USER,
                password: process.env.DB_PASSWORD,
                database:process.env.DB_NAME
            }
        )

        const[rows]= await db.execute(
            "UPDATE users SET status=? WHERE user_id=?",
            [status, userId]
        )

        console.log("Affected Rows:", rows.affectedRows)
        await db.end()

        return rows.affectedRows;

    }catch(err){
        console.log("Error:",err.message)
    }

    
}

updateUserStatus(2, "inactive")

async function deleteUser(userId) {
    try{

        const db= await mysql.createConnection(
            {
                host:process.env.DB_HOST,
                port:process.env.DB_PORT || 3306,
                user:process.env.DB_USER,
                password: process.env.DB_PASSWORD,
                database:process.env.DB_NAME
            }
        )

        const[rows]= await db.execute(
            "DELETE FROM users WHERE user_id=?",
            [userId]
        )

        console.log("Affected Rows:", rows.affectedRows)
        await db.end()

        return rows.affectedRows;

    }catch(err){
        console.log("Error:",err.message)
    }

    
}

deleteUser(6)






