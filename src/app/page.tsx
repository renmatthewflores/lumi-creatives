import Link from "next/link";
import Calculator from "../components/Calculator";
import CodeShowcase from "../components/CodeShowcase";
import styles from "./page.module.css";
// We will create auth in a moment, so let's import it
import { auth } from "@/auth";

export default async function Home() {
  // Fetch session server-side using next-auth
  let session = null;
  try {
    session = await auth();
  } catch (e) {
    // Auth might not be configured yet during initial setup
  }

  return (
    <div className={styles.container}>
      {/* Sticky Header */}
      <header className={styles.header}>
        <div className={`${styles.container} ${styles.headerInner}`}>
          <div className={styles.logo}>
            <span>✦</span> Lumi Creatives
          </div>
          <nav className={styles.nav}>
            <a href="#services" className={styles.navLink}>Services</a>
            <a href="#calculator" className={styles.navLink}>ROI Calculator</a>
            <a href="#code" className={styles.navLink}>Code Showcase</a>
            {session ? (
              <>
                <Link href="/dashboard" className={styles.navLink}>Dashboard</Link>
                <a href="/api/auth/signout" className={styles.btnSecondary}>Sign Out</a>
              </>
            ) : (
              <a href="/api/auth/signin" className={styles.btnPrimary}>Client Portal</a>
            )}
          </nav>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.heroGlow} />
          <div className={styles.heroContainer}>
            <div className={styles.heroText}>
              <h1 className={styles.heroTitle}>
                Unchain Your Spreadsheets.<br />
                <span className={styles.heroHighlight}>Automate Your Output.</span>
              </h1>
              <p className={styles.heroDesc}>
                Lumi Creatives design and deploy premium, high-performance spreadsheet automations and digital workflows. 
                We turn hours of manual report collation into single-click instant operations.
              </p>
              <div className={styles.heroButtons}>
                <a href="#calculator" className={styles.btnPrimary}>Calculate Savings</a>
                <a href="#services" className={styles.btnSecondary}>Explore Services</a>
              </div>
            </div>
            <div className={styles.heroGraphicContainer}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src="/hero-graphic.png" 
                alt="Futuristic Automation Graphic" 
                className={`${styles.heroGraphic} animate-float`}
              />
            </div>
          </div>
        </section>

        {/* Services Grid Section */}
        <section id="services" className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>Services</span>
            <h2 className={styles.sectionTitle}>Custom Built Office Automations</h2>
            <p className={styles.sectionDesc}>
              We develop custom, robust scripts and workflows that fit your exact business reporting format.
            </p>
          </div>
          <div className={styles.grid3}>
            <div className={styles.card}>
              <div className={styles.cardIcon}>📊</div>
              <h3 className={styles.cardTitle}>VBA & Excel Macros</h3>
              <p className={styles.cardDesc}>
                Embedded macros that clean data tables, consolidate multiple sheets, generate formulas, and format professional PDFs locally in seconds.
              </p>
            </div>
            <div className={`${styles.card}`}>
              <div className={`${styles.cardIcon} ${styles.cardIconEmerald}`}>⚙️</div>
              <h3 className={styles.cardTitle}>Power Automate & APIs</h3>
              <p className={styles.cardDesc}>
                Automatic cloud synchronization. Connect your Excel sheets to Teams, Outlook email triggers, SharePoint drives, SQL databases, and third-party APIs.
              </p>
            </div>
            <div className={styles.card}>
              <div className={`${styles.cardIcon} ${styles.cardIconAmber}`}>🐍</div>
              <h3 className={styles.cardTitle}>Python Data Scripts</h3>
              <p className={styles.cardDesc}>
                Advanced scraping, large-scale CSV consolidation, and custom dashboards. Ideal for data warehouses or processing datasets that crash Excel.
              </p>
            </div>
          </div>
        </section>

        {/* ROI Calculator Section */}
        <section id="calculator" className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>ROI Estimator</span>
            <h2 className={styles.sectionTitle}>Reclaim Your Time</h2>
            <p className={styles.sectionDesc}>
              See how much time and money Lumi Creatives can save your business through customized scripting.
            </p>
          </div>
          <Calculator />
        </section>

        {/* Code Showcase Section */}
        <section id="code" className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>Under the Hood</span>
            <h2 className={styles.sectionTitle}>High-Quality Automation Code</h2>
            <p className={styles.sectionDesc}>
              We write clean, documented, and easily maintainable scripts. Toggle below to review snippet examples.
            </p>
          </div>
          <CodeShowcase />
        </section>
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerLogo}>✦ Lumi Creatives</div>
          <p>© {new Date().getFullYear()} Lumi Creatives. All rights reserved.</p>
          <p style={{ marginTop: "0.5rem", fontSize: "0.8rem" }}>
            Premium workflow & spreadsheet solutions for high-velocity teams.
          </p>
        </div>
      </footer>
    </div>
  );
}
