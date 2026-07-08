import Link from 'next/link';

export default function Contact() {
  return (
    <main className="container page">
      <Link href="/" className="logo">Fan<span>Club</span></Link>
      <h1>Contact</h1>
      <p>FanClub is currently in pre-launch development and is evaluating platform, compliance and payment partners.</p>
      <p>Founder: Vitor Mendes</p>
      <p>Email: <a href="mailto:x1midias@gmail.com">x1midias@gmail.com</a></p>
      <p><Link href="/">Back to home</Link></p>
    </main>
  );
}
