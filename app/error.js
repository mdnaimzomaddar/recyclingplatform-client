"use client";
export default function Error({ reset }) {
  return (
    <div className="py-20 text-center">
      <h1 className="text-6xl font-bold text-primary">500</h1>
      <p className="my-3">Something went wrong on our side.</p>
      <button className="btn btn-primary" onClick={reset}>Try again</button>
    </div>
  );
}