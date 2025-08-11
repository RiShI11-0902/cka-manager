import db from "./index.js";
import { User } from "./types.js";
import bcrypt from "bcryptjs";


export function signup(email: string, password: string, role = "user"): Promise<{ success: boolean; message: string }> {
  return new Promise((resolve, reject) => {
    // Check if user exists
    db.get("SELECT * FROM users WHERE email = ?", [email], (err, existingUser) => {
      if (err) {
        return reject({ success: false, message: err.message });
      }
      if (existingUser) {
        return resolve({ success: false, message: "Email already registered." });
      }

      // Hash password
      const hashedPassword = bcrypt.hashSync(password, 10);

      // Insert new user
      db.run(
        "INSERT INTO users (email, password, role) VALUES (?, ?, ?)",
        [email, hashedPassword, role],
        function (insertErr) {
          if (insertErr) {
            return reject({ success: false, message: insertErr.message });
          }
          resolve({ success: true, message: "User registered successfully." });
        }
      );
    });
  });
}

// ✅ Login: Authenticate a user
export async function login(email: string, password: string): Promise<{ success: boolean; message: string; user?: User }> {
  return new Promise((resolve, reject) => {
    db.get("SELECT * FROM users WHERE email = ?", [email], (err, row) => {
      if (err) return reject({ success: false, message: err.message });

      if (!row) return resolve({ success: false, message: "User not found." });

      const user = row as User;
      const valid = bcrypt.compareSync(password, user.password!);
      if (!valid) return resolve({ success: false, message: "Incorrect password." });

      const { password: _, ...userWithoutPassword } = user;
      resolve({ success: true, message: "Login successful.", user: userWithoutPassword });
    });
  });
}
// export function addUser(email: string, password: string, role: 'admin' | 'user' = 'user'): User {
//   const stmt = db.prepare("INSERT INTO users (email, password, role) VALUES (?, ?, ?)");
//   const result = stmt.run(email, password, role);
//   return {
//     id: Number(result.lastInsertRowid),
//     email,
//     password,
//     role
//   };
// }

// // Get all users
// export function getAllUsers(): User[] {
//   const stmt = db.prepare("SELECT * FROM users");
//   return stmt.all() as User[];
// }

// // Optionally get user by email
// export function getUserByEmail(email: string): User | undefined {
//   const stmt = db.prepare("SELECT * FROM users WHERE email = ?");
//   return stmt.get(email) as User | undefined;
// }