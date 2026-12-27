export function paginate(list, page, size = 10) {
  const pages = Math.max(1, Math.ceil(list.length / size));
  const current = Math.min(page, pages);
  return { rows: list.slice((current - 1) * size, current * size), pages, current };
}

export default function Pager({ current, pages, onChange }) {
  return (
    <div className="join">
      <button className="btn join-item btn-sm" disabled={current <= 1} onClick={() => onChange(current - 1)}>Previous</button>
      <span className="btn join-item btn-sm">{current} / {pages}</span>
      <button className="btn join-item btn-sm" disabled={current >= pages} onClick={() => onChange(current + 1)}>Next</button>
    </div>
  );
}