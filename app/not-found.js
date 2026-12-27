import Link from "next/link";
export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <h1 className="text-6xl font-bold text-primary">404</h1>
      <p className="my-3">We could not find that page.</p>
      <Link href="/" className="btn btn-primary">Go home</Link>
    </div>
  );
}