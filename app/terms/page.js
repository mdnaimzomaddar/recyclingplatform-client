import LegalPage from "@/components/LegalPage";

const sections = [
  ["Using the service", "Give accurate contact and address details. Keep your password private."],
  ["Requests", "A request is confirmed only after an admin approves it. Pickups are available in active service areas."],
  ["Fees and payment", "The estimate is for planning. The final fee is the collected weight multiplied by the price saved with your request. Payment is made through SSLCommerz."],
  ["Cancellation", "You can cancel while a request is requested, approved or scheduled, but not after collection starts."],
  ["Items we do not accept", "Do not include medical, chemical, explosive or other hazardous waste."],
];

export default function Page() {
  return <LegalPage title="Terms and Conditions" intro="The rules for requesting and paying for a pickup." sections={sections} />;
}