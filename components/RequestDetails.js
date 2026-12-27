export const Badge = ({ status }) => {
  const color = ["REJECTED", "CANCELLED", "FAILED"].includes(status) ? "badge-error" : ["COMPLETED", "PAID"].includes(status) ? "badge-primary" : "badge-accent";
  return <span className={`badge ${color}`}>{status.replace("_", " ")}</span>;
};

const flow = ["REQUESTED", "APPROVED", "SCHEDULED", "COLLECTED", "AWAITING_PAYMENT", "PAID", "COMPLETED"];
const day = (d) => (d ? new Date(d).toLocaleDateString("en-GB") : "Not set yet");

export default function RequestDetails({ r }) {
  const reached = flow.indexOf(r.status);
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="text-2xl font-bold">{r.requestNumber}</h2>
        <Badge status={r.status} /> <span className="text-sm">Payment:</span> <Badge status={r.paymentStatus} />
      </div>
      {reached >= 0 && (
        <div className="overflow-x-auto">
          <ul className="steps text-xs">
            {flow.map((s, i) => <li key={s} className={`step ${i <= reached ? "step-primary" : ""}`}>{s.replace("_", " ")}</li>)}
          </ul>
        </div>
      )}
      {r.rejectionReason && <p className="alert alert-error alert-soft">{r.rejectionReason}</p>}
      <div className="overflow-x-auto">
        <table className="table">
          <thead><tr><th>Category</th><th>Price/kg</th><th>Estimated</th><th>Actual</th></tr></thead>
          <tbody>
            {r.items.map((i) => (
              <tr key={i.category}>
                <td>{i.categoryName}<div className="text-xs opacity-70">{i.description}</div>{i.image && <a className="link text-xs" href={i.image} target="_blank">Photo</a>}</td>
                <td>৳{i.unitPrice}</td><td>{i.estimatedWeight} kg</td><td>{i.actualWeight != null ? `${i.actualWeight} kg` : "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        <p><b>Customer:</b> {r.customerName}, {r.customerPhone || r.customerEmail}</p>
        <p><b>Address:</b> {r.address}, {r.areaName}</p>
        <p><b>Preferred:</b> {day(r.preferredDate)}, {r.timeSlot}</p>
        <p><b>Scheduled:</b> {day(r.confirmedDate)} {r.confirmedSlot}</p>
        <p><b>Operator:</b> {r.operatorName ? `${r.operatorName}, ${r.operatorPhone}` : "Not assigned"}</p>
        <p><b>Instructions:</b> {r.instructions || "-"}</p>
        <p><b>Estimated fee:</b> ৳{r.estimatedFee}</p>
        <p><b>Final fee:</b> {r.finalFee != null ? `৳${r.finalFee}` : "After collection"}</p>
        <p><b>Collection notes:</b> {r.collectionNotes || "-"}</p>
        
        <div>
          <h3 className="font-bold">Recycling summary</h3>
          {r.items.map((i) => (
            <p key={i.category}>
              {i.categoryName}: {i.processingStatus === "PROCESSED"
                ? `${i.recyclableWeight} kg recyclable, ${i.nonRecyclableWeight} kg non-recyclable${i.centerName ? `, ${i.centerName}` : ""}. ${i.processingNotes || ""}`
                : "Pending"}
            </p>
          ))}
        </div>

      </div>
    </div>
  );
}