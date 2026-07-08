import Link from 'next/link';

export default function Terms() {
  return (
    <main className="container page">
      <Link href="/" className="logo">Fan<span>Club</span></Link>
      <h1>Terms of Service</h1>
      <p>Effective date: Pre-launch draft.</p>
      <p>FanClub is currently a pre-launch creator monetization platform. This website is provided for informational and partner-review purposes only.</p>
      <p>The public platform will be intended for verified adult creators and users who comply with all applicable laws and platform policies. Illegal content, non-consensual content, exploitation, impersonation and intellectual property violations will be prohibited.</p>
      <p>Features described on this website may change before launch. Final terms for creators, users, payments, wallet credits, refunds and content moderation will be published before public availability.</p>
      <p>Contact: <a href="mailto:x1midias@gmail.com">x1midias@gmail.com</a></p>
      <p><Link href="/">Back to home</Link></p>
    </main>
  );
}
