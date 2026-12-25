const mysql=require('mysql2/promise');
const dotenv=require('dotenv');
dotenv.config();


async function getAllcourses() {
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

        const[rows,cols]= await db.execute("SELECT * FROM courses")
        console.table(rows)
        await db.end()

    }catch(err){
        console.log("Error:",err.message)
    }

    
}
getAllcourses() 

async function  getCourseById(course_id) {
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

        const[rows]= await db.execute( "SELECT * FROM courses WHERE course_id =?",[course_id])

        console.table(rows)
        await db.end()

    }catch(err){
        console.log("Error:",err.message)
    }

    
}
 getCourseById(1)

 async function createCourse(courseName, description, startDate, endDate, totalPlannedHours) {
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
            "INSERT INTO courses (course_name, description, start_date, end_date, total_planned_hours) VALUES (?, ?, ?, ?, ?)",
            [courseName, description, startDate, endDate, totalPlannedHours]
        )

        console.log("Inserted Course ID:", rows.insertId)
        await db.end()

        return rows.insertId;

    }catch(err){
        console.log("Error:",err.message)
    }

    
}

 createCourse(
     "Java Programming",
     "Core Java and Advanced Java",
     "2027-01-01",
     "2027-04-30",
     80
 )




async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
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
            "UPDATE courses SET course_name=?, description=?, start_date=?, end_date=?, total_planned_hours=? WHERE course_id=?",
            [courseName, description, startDate, endDate, totalPlannedHours, courseId]
        )

        console.log("Affected Rows:", rows.affectedRows)
        await db.end()

        return rows.affectedRows;

    }catch(err){
        console.log("Error:",err.message)
    }

    
}

 updateCourse(
     1,
     "Full Stack Development",
     "Frontend and Backend Development",
     "2026-12-01",
     "2027-03-31",
     150
 )




async function updateCourseStatus(courseId, status) {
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
            "UPDATE courses SET status=? WHERE course_id=?",
            [status, courseId]
        )

        console.log("Affected Rows:", rows.affectedRows)
        await db.end()

        return rows.affectedRows;

    }catch(err){
        console.log("Error:",err.message)
    }

    
}

updateCourseStatus(1, "completed")




async function deleteCourse(courseId) {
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
            "DELETE FROM courses WHERE course_id=?",
            [courseId]
        )

        console.log("Affected Rows:", rows.affectedRows)
        await db.end()

        return rows.affectedRows;

    }catch(err){
        console.log("Error:",err.message)
    }

    
}

deleteCourse(4)




async function getCoursesByStatus(status) {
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
            "SELECT * FROM courses WHERE status=?",
            [status]
        )

        console.table(rows)
        await db.end()

        return rows;

    }catch(err){
        console.log("Error:",err.message)
    }

    
}

getCoursesByStatus("active")
