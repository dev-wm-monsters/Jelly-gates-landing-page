import type { Metadata } from "next";
import Link from "next/link";
import { ContactEmail } from "@/components/ContactEmail";
import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Delete your data",
  description: "How to delete your Jelly Gates data, including the cloud backup and purchase records.",
  path: "/delete-data/",
});

export default function Page() {
  return (
    <LegalPage title="Delete your data" path="/delete-data/">

<p>Jelly Gates has no login. Here is what data exists and how to remove it.</p>
<h2>1. Data on your device</h2>
<p>Your progress, settings and coins are stored on your device. <strong>Uninstalling the game (or clearing its storage in your device settings) deletes it.</strong></p>
<h2>2. Cloud backup and purchase records</h2>
<p>Your progress is backed up under an anonymous id (the <strong>Player ID</strong> in the game's Settings), and purchases are recorded with the same id. To delete them:</p>
<ol><li>E-mail <ContactEmail /> with the subject "Delete my data".</li>
<li>Include the Player ID from Settings. We do not need your name or card details.</li>
<li>We delete the backup, the anonymous id and the purchase records linked to it within 30 days, except records we must keep for fraud prevention or legal reasons (we'll tell you if so).</li></ol>
<p className="note">After deletion we can no longer restore that progress. Purchases tied to your Google Play or Apple account can still be restored with Restore purchases.</p>
<p>Analytics and crash data are not linked to your Player ID and expire automatically (crash reports after 90 days).</p>
<h2>3. Advertising data</h2>
<p>Reset or delete your advertising ID in your device settings, and manage Google ad data at <a href="https://myadcenter.google.com/" rel="noopener">myadcenter.google.com</a>.</p>
<p>See our <Link href="/privacy/">Privacy Policy</Link> for details.</p>

    </LegalPage>
  );
}
