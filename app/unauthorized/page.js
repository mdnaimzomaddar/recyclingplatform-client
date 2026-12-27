import Link from "next/link";
export default function Page() {
  return (
    <div className="py-20 text-center">
      <h1 className="text-3xl font-bold">Please log in</h1>
      <Link href="/login" className="btn btn-primary mt-4">Login</Link>
    </div>
  );
}