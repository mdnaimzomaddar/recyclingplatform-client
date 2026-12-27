import { headers } from "next/headers";
import { ObjectId } from "mongodb";
import { auth, db } from "@/lib/auth";

const fail = (message, status = 400) => Response.json({ message }, { status });
const isAdmin = async () => (await auth.api.getSession({ headers: await headers() }))?.user.role === "admin";
const users = db.collection("user");

export async function GET() {
  if (!(await isAdmin())) return fail("Access denied", 403);
  const list = await users.find({ role: "operator" }).toArray();
  return Response.json(list.map(({ _id, name, email, phone, isActive }) => ({ _id: String(_id), name, email, phone, isActive })));
}

export async function POST(req) {
  if (!(await isAdmin())) return fail("Access denied", 403);
  const { name, email, phone, password } = await req.json();
  if (!name?.trim() || !phone?.trim() || !/^\S+@\S+\.\S+$/.test(email) || password?.length < 8 || !password)
    return fail("Fill all fields. Password needs 8 characters.");
  const ctx = await auth.$context;
  if (await ctx.internalAdapter.findUserByEmail(email.toLowerCase())) return fail("Email already exists");
  const user = await ctx.internalAdapter.createUser({
    name, phone, email: email.toLowerCase(), emailVerified: false, role: "operator", isActive: true,
  });
  await ctx.internalAdapter.linkAccount({
    userId: user.id, accountId: user.id, providerId: "credential", password: await ctx.password.hash(password),
  });
  return Response.json({ message: "Operator created" }, { status: 201 });
}

export async function PATCH(req) {
  if (!(await isAdmin())) return fail("Access denied", 403);
  const { id, name, phone, isActive } = await req.json();
  const changes = {};
  if (name?.trim()) changes.name = name;
  if (phone?.trim()) changes.phone = phone;
  if (typeof isActive === "boolean") changes.isActive = isActive;
  await users.updateOne({ _id: new ObjectId(id), role: "operator" }, { $set: changes });
  if (isActive === false) await (await auth.$context).internalAdapter.deleteUserSessions(id);
  return Response.json({ message: "Updated" });
}

export async function DELETE(req) {
  if (!(await isAdmin())) return fail("Access denied", 403);
  const id = new URL(req.url).searchParams.get("id");
  const ctx = await auth.$context;
  await ctx.internalAdapter.deleteUserSessions(id);
  const filter = { _id: new ObjectId(id), role: "operator" };
  if (await db.collection("requests").findOne({ operatorId: id })) {
    await users.updateOne(filter, { $set: { isActive: false } });
    return Response.json({ message: "Has records, so the account was deactivated" });
  }
  if ((await users.deleteOne(filter)).deletedCount) await db.collection("account").deleteMany({ userId: new ObjectId(id) });
  return Response.json({ message: "Deleted" });
}