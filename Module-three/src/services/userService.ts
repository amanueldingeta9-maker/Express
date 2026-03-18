import db from "../db";
import { User } from "../types/user";

export async function findUserById(id: number): Promise<User | null> {
  const user = await db.query("SELECT * FROM users WHERE id = $1", [id]);
  if (!user) return null;

  user.profileComplete = !!(user.name && user.email);
  return user;
}

export async function createUser(name: string, email: string): Promise<User> {
  if (!name || !email) throw new Error("Invalid input");
  const user = await db.query(
    "INSERT INTO users(name, email) VALUES($1, $2) RETURNING *",
    [name, email]
  );
  return user;
}
