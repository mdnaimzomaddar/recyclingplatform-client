import LegalPage from "@/components/LegalPage";

const sections = [
  ["What we collect", "Your name, email, phone number, pickup address, request details, photos you upload and payment records."],
  ["How we use it", "To arrange pickups, calculate fees, send notifications and show your history."],
  ["Who can see it", "You, our admin, and the operator assigned to your request."],
  ["Other services", "We use Google (sign-in and the Gemini assistant), SSLCommerz (payments), ImgBB (image hosting), MongoDB Atlas (database) and Vercel (hosting). We do not store card details."],
  ["Your choices", "You can update your profile from your dashboard. To ask about your data, email hello@ecocollect.example."],
];

export default function Page() {
  return <LegalPage title="Privacy Policy" intro="What information we handle and why." sections={sections} />;
}