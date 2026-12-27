import Link from "next/link";
import { getCategories } from "@/lib/categories";
import { FaRecycle, FaFacebook, FaXTwitter, FaLinkedin } from "react-icons/fa6";

export default async function Footer() {
  const categories = await getCategories();
  return (
    <footer className="mt-16 bg-primary text-primary-content">
      <div className="wrap grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="flex items-center gap-2 text-xl font-bold"><FaRecycle /> EcoCollect</p>
          <p className="mt-2 text-sm">We pick up sorted waste from homes and businesses and send it to be recycled.</p>
        </div>
        <div className="flex flex-col gap-1 text-sm">
          <h3 className="text-base font-bold">Quick links</h3>
          <Link href="/">Home</Link><Link href="/about">About Us</Link><Link href="/services">Services</Link>
        </div>
        <div className="flex flex-col gap-1 text-sm">
          <h3 className="text-base font-bold">Waste categories</h3>
          {categories.slice(0, 5).map((c) => (
            <Link key={c._id} href={`/waste-categories#${c._id}`}>{c.name}</Link>
          ))}
        </div>
        <div className="flex flex-col gap-1 text-sm">
          <h3 className="text-base font-bold">Contact</h3>
          <p>Khulna, Bangladesh</p>
          <a href="mailto:hello@ecocollect.example">hello@ecocollect.example</a>
          <a href="tel:+8801700000000">+880 1700-000000</a>
          <div className="mt-2 flex gap-4">
            <a href="https://facebook.com" aria-label="Facebook"><FaFacebook size={20} /></a>
            <a href="https://x.com" aria-label="X"><FaXTwitter size={20} /></a>
            <a href="https://linkedin.com" aria-label="LinkedIn"><FaLinkedin size={20} /></a>
          </div>
        </div>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-3 border-t border-white/20 py-4 text-sm">
        <p>© {new Date().getFullYear()} EcoCollect. All rights reserved.</p>
        <p className="flex gap-4"><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms and Conditions</Link></p>
      </div>
    </footer>
  );
}
