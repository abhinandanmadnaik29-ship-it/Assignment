
const mysql=require('mysql2/promise');
const dotenv=require('dotenv');
dotenv.config();


async function getAllmodules() {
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

        const[rows,cols]= await db.execute("SELECT * FROM modules")
        console.table(rows)
        await db.end()

        return rows;

    }catch(err){
        console.log("Error:",err.message)
    }

    
}
 getAllmodules() 



async function getModuleById(module_id) {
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
            "SELECT * FROM modules WHERE module_id =?",
            [module_id]
        )

        console.table(rows)
        await db.end()

        return rows.length > 0 ? rows[0] : null;

    }catch(err){
        console.log("Error:",err.message)
    }

    
}
getModuleById(1)




async function getModulesByCourse(courseId) {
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
            "SELECT * FROM modules WHERE course_id=?",
            [courseId]
        )

        console.table(rows)
        await db.end()

        return rows;

    }catch(err){
        console.log("Error:",err.message)
    }

    
}
getModulesByCourse(1)




async function createModule(courseId, moduleName, description, plannedHours) {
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
            "INSERT INTO modules (course_id, module_name, description, planned_hours) VALUES (?, ?, ?, ?)",
            [courseId, moduleName, description, plannedHours]
        )

        console.log("Inserted Module ID:", rows.insertId)
        await db.end()

        return rows.insertId;

    }catch(err){
        console.log("Error:",err.message)
    }

    
}

 createModule(
     1,
     "Bootstrap",
     "Introduction to Bootstrap",
     15
 )




async function updateModule(moduleId, moduleName, description, plannedHours) {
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
            "UPDATE modules SET module_name=?, description=?, planned_hours=? WHERE module_id=?",
            [moduleName, description, plannedHours, moduleId]
        )

        console.log("Affected Rows:", rows.affectedRows)
        await db.end()

        return rows.affectedRows;

    }catch(err){
        console.log("Error:",err.message)
    }

    
}

 updateModule(
     2,
     "Advanced JavaScript",
     "Advanced JavaScript concepts",
     30
 )




async function updateModuleStatus(moduleId, status) {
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
            "UPDATE modules SET status=? WHERE module_id=?",
            [status, moduleId]
        )

        console.log("Affected Rows:", rows.affectedRows)
        await db.end()

        return rows.affectedRows;

    }catch(err){
        console.log("Error:",err.message)
    }

    
}

 updateModuleStatus(2, "completed")




async function deleteModule(moduleId) {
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
            "DELETE FROM modules WHERE module_id=?",
            [moduleId]
        )

        console.log("Affected Rows:", rows.affectedRows)
        await db.end()

        return rows.affectedRows;

    }catch(err){
        console.log("Error:",err.message)
    }

    
}

deleteModule(10)
