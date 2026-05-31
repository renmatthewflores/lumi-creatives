import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import styles from "./dashboard.module.css";

export default async function DashboardPage() {
  // Query active session
  const session = await auth();
  
  // If not authenticated, redirect to homepage
  if (!session || !session.user) {
    redirect("/");
  }

  const user = session.user;
  const initials = user.name 
    ? user.name.split(" ").map(n => n[0]).join("").toUpperCase() 
    : user.email 
      ? user.email[0].toUpperCase() 
      : "U";

  return (
    <div className={styles.layout}>
      {/* Sidebar Navigation */}
      <aside className={styles.sidebar}>
        <div>
          <div className={styles.brand}>✦ Lumi Creatives</div>
          <nav className={styles.menu}>
            <Link href="/dashboard" className={`${styles.menuItem} ${styles.menuItemActive}`}>
              ⚙️ Client Dashboard
            </Link>
            <Link href="/" className={styles.menuItem}>
              🏠 Back to Homepage
            </Link>
          </nav>
        </div>

        <div className={styles.userCard}>
          <div className={styles.userAvatar}>
            {user.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={user.image} alt={user.name || "User"} className={styles.userAvatar} />
            ) : (
              initials
            )}
          </div>
          <div style={{ overflow: "hidden" }}>
            <div className={styles.userName}>{user.name || user.email}</div>
            <div className={styles.userRole}>Client Partner</div>
          </div>
        </div>
      </aside>

      {/* Main Dashboard Workspace */}
      <main className={styles.main}>
        <div className={styles.welcomeSection}>
          <h1 className={styles.welcomeTitle}>Welcome back, {user.name || "partner"}!</h1>
          <p className={styles.welcomeSubtitle}>Lumi Creatives Automation Portal — Client Console</p>
        </div>

        {/* System Health & Financial ROI Widgets */}
        <div className={styles.metricsGrid}>
          <div className={styles.metricCard}>
            <div className={styles.metricLabel}>Active Systems</div>
            <div className={styles.metricValue}>3</div>
            <div className={`${styles.metricTrend} ${styles.trendUp}`}>✦ Online & Operational</div>
          </div>
          <div className={styles.metricCard}>
            <div className={styles.metricLabel}>Hours Reclaimed (MTD)</div>
            <div className={styles.metricValue}>42.5 hrs</div>
            <div className={`${styles.metricTrend} ${styles.trendUp}`}>▲ +12% from last month</div>
          </div>
          <div className={styles.metricCard}>
            <div className={styles.metricLabel}>Financial ROI (YTD)</div>
            <div className={styles.metricValue}>$4,650</div>
            <div className={`${styles.metricTrend} ${styles.trendNeutral}`}>● Measured at standard rate</div>
          </div>
        </div>

        {/* Detail Panel grids */}
        <div className={styles.contentGrid}>
          <div className={styles.panel}>
            <div className={styles.panelTitle}>
              <span>Automation Pipeline & Job Logs</span>
              <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Real-time updates</span>
            </div>
            
            <div className={styles.logList}>
              <div className={`${styles.logItem} ${styles.logItemSuccess}`}>
                <div className={styles.logInfo}>
                  <div className={styles.logTitle}>Spreadsheet Aggregator Tool v2.4</div>
                  <div className={styles.logTime}>Trigger: Schedule (Every weekday 6:00 AM)</div>
                  <div style={{ color: "var(--text-secondary)", fontSize: "0.85rem", marginTop: "0.5rem" }}>
                    Status: Pulled 14 regional sales sheets, consolidated into main ledger, generated PDF reports and emailed to stakeholders.
                  </div>
                </div>
                <span className={`${styles.statusIndicator} ${styles.statusSuccess}`}>Active / Complete (2.8s)</span>
              </div>

              <div className={`${styles.logItem} ${styles.logItemSuccess}`}>
                <div className={styles.logInfo}>
                  <div className={styles.logTitle}>Outlook Invoice Extractor</div>
                  <div className={styles.logTime}>Trigger: Webhook (New attachment in billing@lumi)</div>
                  <div style={{ color: "var(--text-secondary)", fontSize: "0.85rem", marginTop: "0.5rem" }}>
                    Status: Extracted PDF invoices from incoming mail, structured tabular data, uploaded metadata directly to cloud tracking database.
                  </div>
                </div>
                <span className={`${styles.statusIndicator} ${styles.statusSuccess}`}>Listening</span>
              </div>

              <div className={`${styles.logItem} ${styles.logItemWarning}`}>
                <div className={styles.logInfo}>
                  <div className={styles.logTitle}>VBA Inventory Sync Macro</div>
                  <div className={styles.logTime}>Trigger: Local manual execution (Downloaded workbook)</div>
                  <div style={{ color: "var(--text-secondary)", fontSize: "0.85rem", marginTop: "0.5rem" }}>
                    Status: Offline workbook execution. Local VBA macro template ready for download. Please ensure Excel macro settings are enabled.
                  </div>
                </div>
                <span className={`${styles.statusIndicator} ${styles.statusWarning}`}>Ready / Local</span>
              </div>
            </div>
          </div>

          <div className={styles.panel}>
            <div className={styles.panelTitle}>Request New Automation</div>
            <form className={styles.form}>
              <div className={styles.formField}>
                <label className={styles.formLabel}>Workflow Title</label>
                <input type="text" className={styles.formInput} placeholder="e.g. Daily Inventory Reconciliation" required />
              </div>
              <div className={styles.formField}>
                <label className={styles.formLabel}>Describe the manual process</label>
                <textarea 
                  className={styles.formInput} 
                  rows={4} 
                  placeholder="Explain what spreadsheet or task you currently do by hand. List files, column fields, and frequencies."
                  required
                />
              </div>
              <div className={styles.formField}>
                <label className={styles.formLabel}>Upload spreadsheet template (Optional)</label>
                <input type="file" className={styles.formInput} style={{ cursor: "pointer" }} />
              </div>
              <button type="submit" className={styles.submitBtn}>
                Submit Script Request
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
