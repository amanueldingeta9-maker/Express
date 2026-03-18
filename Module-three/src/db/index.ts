// Fake DB wrapper for demo
import { User } from "../types/user";

export default {
  async query(sql: string, params: any[]): Promise<User> {
    console.log("Executing SQL:", sql, params);
    return { id: 1, name: "Tamiru", email: "tamiru@example.com" }; // mock result
  }
};
