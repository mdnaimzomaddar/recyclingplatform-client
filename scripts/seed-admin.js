import { auth, db, closeDb } from "../lib/auth.js";

const { ADMIN_EMAIL: email, ADMIN_PASSWORD: password } = process.env;
try {
  if (!(await db.collection("user").findOne({ email }))) {
    await auth.api.signUpEmail({ body: { name: "Admin", email, password, phone: "01700000000" } });
  }
  await db.collection("user").updateOne({ email }, { $set: { role: "admin" } });
  console.log("Admin ready:", email);
} finally {
  await closeDb();
}
