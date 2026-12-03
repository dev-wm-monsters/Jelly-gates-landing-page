import type { Metadata } from "next";
import Link from "next/link";
import { ContactEmail } from "@/components/ContactEmail";
import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How Jelly Gates handles data: on-device storage, ads, purchases and your rights.",
  path: "/privacy/",
});

export default function Page() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy/">

<p><strong>Effective date:</strong> 3 December 2026</p>
<p>This policy explains what happens to information when you play Jelly Gates (the "Game"), published by <a href="https://wakeupmonster.com/" rel="noopener">Wakeup Monster</a> ("we", "us"). On Google Play the Game is published from the developer account of Rajat Khoware on behalf of Wakeup Monster.</p>
<h2>1. What we collect</h2>
<ul><li><strong>Game progress and settings.</strong> Stored on your device and backed up to Google Firebase under an anonymous id, with no name, email or contact details. Settings shows this as your <strong>Player ID</strong>, which support can use to find or restore your backup.</li>
<li><strong>Usage and crash data.</strong> Gameplay events (for example levels started and completed), device model, OS version and crash reports, used to improve the Game and fix bugs.</li>
<li><strong>Game settings.</strong> The Game downloads its settings using a Firebase installation ID.</li>
<li><strong>Ads.</strong> Advertising ID, IP address (used for approximate location), ad interactions and diagnostics, used to show and measure ads and prevent fraud.</li>
<li><strong>Purchases.</strong> Payments are handled by Google Play or Apple; we never see your card details. Purchases are validated using the purchase token, product id and your anonymous id.</li></ul>
<p>We do not collect your name, email, phone number, contacts, photos or precise location. Data is sent over encrypted connections (HTTPS).</p>
<h2>2. Third-party services</h2>
<p>We use <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">Google AdMob</a> (ads), <a href="https://firebase.google.com/support/privacy" rel="noopener">Google Firebase</a> (analytics, crash reports, game settings and the anonymous cloud backup) and <a href="https://www.revenuecat.com/privacy" rel="noopener">RevenueCat</a> (purchase validation). These services may process device identifiers and usage data under their own privacy policies. AdMob may use data to personalise ads where permitted.</p>
<h2>3. Your ad choices</h2>
<ul><li><strong>EEA, UK and Switzerland:</strong> the Game shows Google's consent message before personalised ads. You can change your choice at any time with <strong>Privacy options</strong> in the Game's Settings.</li>
<li><strong>iOS:</strong> the Game asks permission through Apple's App Tracking Transparency prompt before using your advertising identifier for tracking.</li>
<li>You can reset or delete your advertising ID in your device settings.</li></ul>
<h2>4. Children</h2>
<p>The Game is intended for players aged 13 and over and is not directed at children under 13. We do not knowingly collect personal information from children. If you believe a child has provided data, contact us and we will delete it.</p>
<h2>5. Retention and deletion</h2>
<p>The cloud backup and purchase records are kept until you ask us to delete them; see <Link href="/delete-data/">Delete your data</Link> (you will need the Player ID from Settings). Crash reports are kept for 90 days and analytics data for Firebase's retention period. Uninstalling the Game deletes the data on your device.</p>
<h2>6. Your rights</h2>
<p>Depending on where you live (for example under the GDPR, UK GDPR or CCPA), you may have the right to access, correct, delete or port your data, to object to processing, to withdraw consent and to complain to a supervisory authority. We do not sell personal information. To exercise your rights, e-mail <ContactEmail />. We respond within the period required by law (generally 30 days).</p>
<h2>7. This website</h2>
<p>This website does not use cookies, advertising trackers or analytics. Our hosting provider may keep standard server logs for security and operation.</p>
<h2>8. Changes</h2>
<p>We may update this policy. The effective date above will change, and for material changes we will notify you in the Game or on this page.</p>
<h2>9. Contact</h2>
<p><ContactEmail /></p>

    </LegalPage>
  );
}
