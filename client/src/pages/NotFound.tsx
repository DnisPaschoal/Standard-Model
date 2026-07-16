/** Field Atlas 404: a concise lost-coordinate recovery screen with clear navigation. */
import { Link } from "wouter";
import { ArrowLeft, Orbit } from "lucide-react";

export default function NotFound() {
  return (
    <div className="page empty-page">
      <Orbit size={56} color="var(--lime)" strokeWidth={1.2} />
      <span className="kicker" style={{ marginTop: 28 }}>COORDINATE NOT FOUND · 404</span>
      <h1 style={{ maxWidth: 820, margin: "20px 0" }}>This path left the <em>detector.</em></h1>
      <p style={{ maxWidth: 460 }}>Return to mission control and continue from a verified course coordinate.</p>
      <Link href="/" className="button button-primary"><ArrowLeft size={16} /> Mission control</Link>
    </div>
  );
}
