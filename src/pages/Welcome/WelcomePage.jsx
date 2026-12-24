import { Link } from "react-router-dom";
import { orgPath } from "../../config/routes";
import "../../styles/style.css";

const features = [
  { icon: "◷", title: "Appointments", text: "Keep the day’s schedule clear and easy to follow." },
  { icon: "♡", title: "Patient records", text: "Bring important patient details into one place." },
  { icon: "↗", title: "Practice overview", text: "See the work ahead and keep your team in sync." },
];

export default function WelcomePage() {
  return (
    <main className="welcome-page">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="MediCRM home">
          <span className="brand-mark" aria-hidden="true"><span>+</span></span>
          <span>Medi<span className="brand-light">CRM</span></span>
        </a>
        <div className="flex items-center gap-4">
          <span className="topbar-note"><span className="status-dot" /> Your practice, in good hands</span>
          <Link
            to={orgPath("/login")}
            className="rounded-full bg-[#0b4da2] px-4 py-2 text-xs font-semibold !text-white hover:bg-[#093e85] transition"
          >
            Log In
          </Link>
        </div>
      </header>

      <section className="hero-section" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span /> A calmer way to care</div>
          <h1>Care for people.<br /><em>We’ll help with the rest.</em></h1>
          <p className="intro">Welcome to MediCRM, your home for the everyday details of running a practice. Spend less time keeping track and more time with the people who count.</p>
          <div className="hero-actions">
            <Link className="primary-button !text-white" to={orgPath("/login")}>Log In <span aria-hidden="true">→</span></Link>
            <a className="text-sm font-medium text-[#0b4da2] hover:underline" href="#features">Explore MediCRM</a>
          </div>
        </div>

        <div className="visual-wrap" aria-label="Illustration of a patient care dashboard" role="img">
          <div className="orb orb-one" /><div className="orb orb-two" />
          <div className="dashboard-card">
            <div className="dash-header"><div className="mini-brand"><span>✚</span> MediCRM</div><div className="avatar">DR</div></div>
            <div className="dash-greeting">Good morning, Doctor <span>☀</span></div>
            <div className="dash-subtitle">Here’s your practice at a glance.</div>
            <div className="dash-stats">
              <div className="stat-card"><span className="stat-icon lavender">◷</span><small>Appointments</small><strong>12 <span>today</span></strong></div>
              <div className="stat-card"><span className="stat-icon mint">♡</span><small>Patients</small><strong>248 <span>active</span></strong></div>
            </div>
            <div className="schedule-heading">Coming up <span>View calendar&nbsp; →</span></div>
            <div className="appointment"><div className="time">09:30</div><div className="patient"><b>Olivia Bennett</b><small>Follow-up visit</small></div><span className="appt-tag">In person</span></div>
            <div className="appointment"><div className="time">10:15</div><div className="patient"><b>Noah Williams</b><small>Annual check-up</small></div><span className="appt-tag video">Video</span></div>
          </div>
          <div className="floating-note"><span className="note-check">✓</span><span><b>All caught up</b><small>Your day is looking good</small></span></div>
          <div className="sparkle sparkle-a">✳</div><div className="sparkle sparkle-b">✦</div>
        </div>
      </section>

      <section className="features-section" id="features">
        <div className="section-heading"><span>MADE FOR YOUR DAY</span><h2>Everything in its right place.</h2></div>
        <div className="feature-grid">{features.map((feature) => <article className="feature" key={feature.title}><div className="feature-icon">{feature.icon}</div><h3>{feature.title}</h3><p>{feature.text}</p></article>)}</div>
      </section>
      <footer><a className="brand footer-brand" href="#home"><span className="brand-mark" aria-hidden="true"><span>+</span></span><span>Medi<span className="brand-light">CRM</span></span></a><span>Thoughtful tools for better care.</span><span>© {new Date().getFullYear()} MediCRM</span></footer>
    </main>
  );
}

