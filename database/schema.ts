export function createSchema(db: any) {
  db.serialize(() => {
    db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE,
        password TEXT,
        role TEXT
      )
    `, (err: any) => {
      if (err) {
        console.error("Error creating table:", err.message);
      } else {
        console.log("Users table ready.");
      }
    });

    db.run(`
            CREATE TABLE IF NOT EXISTS students (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                fullName TEXT NOT NULL,
                dob TEXT NOT NULL,
                age INTEGER NOT NULL,
                contact TEXT NOT NULL,
                schoolOrCollege TEXT NOT NULL,
                occupation TEXT NOT NULL,
                hasDisease INTEGER NOT NULL, -- store boolean as 0/1
                tshirtNo INTEGER NOT NULL
            )
        `, (err: any) => {
            if (err) {
                console.error("Error creating students table:", err.message);
            } else {
                console.log("Students table ready.");
            }
    });
  });
  
}
