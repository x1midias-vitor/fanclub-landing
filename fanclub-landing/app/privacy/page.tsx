import Link from 'next/link';

export default function Privacy() {
  return (
    <main className="container page">
      <Link href="/" className="logo">Fan<span>Club</span></Link>
      <h1>Privacy Policy</h1>
      <p>Effective date: Pre-launch draft.</p>
      <p>This website is a pre-launch informational page for FanClub. We may collect basic contact information voluntarily submitted by visitors, such as name, email address and business inquiry details.</p>
      <p>Information submitted through this website may be used to respond to inquiries, evaluate business partnerships and improve the product. We do not sell personal information.</p>
      <p>The full product privacy policy will be published before public launch and will describe account data, creator verification, payments, moderation and user rights in more detail.</p>
      <p>Contact: <a href="mailto:x1midias@gmail.com">x1midias@gmail.com</a></p>
      <p><Link href="/">Back to home</Link></p>
    </main>
  );
}
