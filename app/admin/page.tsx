import Link from 'next/link';
export default function Admin() {
  return <main className="admin-page"><div className="admin-card">
    <div className="admin-top"><Link href="/" className="text-link">← Back to portfolio</Link><span className="section-kicker">STATIC SITE</span></div>
    <h1>Content management</h1>
    <p>This GitHub Pages site is static, so it cannot securely sign in an admin or save edits to a server.</p>
    <p>To update projects, articles or profile details, edit the site content in the project and redeploy. For browser-based publishing, connect a hosted CMS or use a server-backed host with authenticated storage.</p>
    <p className="admin-help">No admin password or private credentials are stored in this public site.</p>
  </div></main>;
}
