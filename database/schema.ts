export function createSchema(db: any) {
  db.serialize(() => {
    db.run(
      `
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE,
        password TEXT,
        role TEXT
      )
    `,
      (err: any) => {
        if (err) {
          console.error("Error creating table:", err.message);
        } else {
          console.log("Users table ready.");
        }
      }
    );

    db.run(
      `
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
        `,
      (err: any) => {
        if (err) {
          console.error("Error creating students table:", err.message);
        } else {
          console.log("Students table ready.");
        }
      }
    );

    db.run(
      `
        CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description TEXT NOT NULL,
        size TEXT CHECK(size IN ('S', 'M', 'L', 'XL')) NOT NULL,
        color TEXT CHECK(color IN ('Red', 'Blue')),
        product_id TEXT UNIQUE NOT NULL,
        quantity INTEGER DEFAULT 0
      )`,
      (err: any) => {
        if (err) {
          console.error("Error creating students table:", err.message);
        } else {
          console.log("Product table ready.");
        }
      }
    );

    db.run(
      `
        CREATE TABLE IF NOT EXISTS vendors (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT,
        address TEXT,
        mobile TEXT,
        date TEXT,
        invoiceNo TEXT
);
`,
      (err: any) => {
        if (err) {
          console.error("Error creating vendors table:", err.message);
        } else {
          console.log("Vendor table ready.");
        }
      }
    );

    db.run(
      `
        CREATE TABLE IF NOT EXISTS purchases (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        vendor_id INTEGER NOT NULL,
        product_id TEXT NOT NULL,
        quantity INTEGER NOT NULL,
        rate REAL NOT NULL,
        total REAL NOT NULL,
        date TEXT DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (vendor_id) REFERENCES vendors(id),
        FOREIGN KEY (product_id) REFERENCES products(product_id)
      )`,
      (err: any) => {
        if (err) {
          console.error("Error creating students table:", err.message);
        } else {
          console.log("Product table ready.");
        }
      }
    );
  });
}
