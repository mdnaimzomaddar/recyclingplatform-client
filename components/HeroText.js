"use client";
import Link from "next/link";
import { motion } from "motion/react";

export default function HeroText() {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <h1 className="text-4xl font-extrabold leading-tight sm:text-6xl">Your waste has somewhere better to go.</h1>
      <p className="mt-4 max-w-md text-lg">Tell us what has piled up. We collect it from your door, weigh it, and send it for sorting.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/dashboard/request-pickup" className="btn btn-accent">Request Waste Pickup</Link>
        <Link href="/services" className="btn btn-outline">Explore Services</Link>
      </div>
    </motion.div>
  );
}