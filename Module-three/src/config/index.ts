export const config = {
  dbUrl: process.env.DB_URL || "postgres://localhost:5432/mydb",
  port: process.env.PORT || 3000
};
