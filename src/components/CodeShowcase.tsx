"use client";

import { useState } from "react";
import styles from "../app/page.module.css";

type Tab = "vba" | "power" | "python";

const SNIPPETS = {
  vba: `Sub AutomateReporting()
    Dim ws As Worksheet, src As Workbook
    Set ws = ThisWorkbook.Sheets("Dashboard")
    
    ' 1. Import latest CSV sales data
    Set src = Workbooks.Open("C:\\Sales\\data.csv")
    src.Sheets(1).UsedRange.Copy ws.Range("A5")
    src.Close SaveChanges:=False
    
    ' 2. Calculate formula fields & output PDF
    ws.Range("E5:E500").Formula = "=C5*D5"
    ws.ExportAsFixedFormat xlTypePDF, "C:\\Reports\\Sales_Summary.pdf"
    
    MsgBox "Automation Completed! Report PDF generated.", vbInformation
End Sub`,
  power: `{
  "trigger": "When a new spreadsheet attachment arrives in Outlook",
  "actions": [
    {
      "step": "Get attachment data",
      "tool": "OneDrive / SharePoint"
    },
    {
      "step": "Run automated script inside Excel Online",
      "action": "FormatTable & GenerateCharts"
    },
    {
      "step": "Send Teams alert to #finance-ops",
      "message": "Monthly Ledger auto-processed: 250 items matched."
    }
  ]
}`,
  python: `import pandas as pd
import glob

# 1. Read and concatenate all monthly Excel sheets automatically
files = glob.glob('./data/sales_*.xlsx')
data_frames = [pd.read_excel(f) for f in files]
all_sales = pd.concat(data_frames, ignore_index=True)

# 2. Perform automated calculations
all_sales['Tax'] = all_sales['Subtotal'] * 0.08
all_sales['Total'] = all_sales['Subtotal'] + all_sales['Tax']

# 3. Output clean aggregated summary to a new Excel sheet
summary = all_sales.groupby('Region')['Total'].sum().reset_index()
summary.to_excel('regional_sales_summary.xlsx', index=False)
print("Spreadsheet consolidated successfully!")`
};

export default function CodeShowcase() {
  const [activeTab, setActiveTab] = useState<Tab>("vba");

  return (
    <div className={styles.terminal}>
      <div className={styles.terminalHeader}>
        <div className={styles.terminalButtons}>
          <span className={`${styles.dot} ${styles.dotRed}`} />
          <span className={`${styles.dot} ${styles.dotYellow}`} />
          <span className={`${styles.dot} ${styles.dotGreen}`} />
        </div>
        <div className={styles.terminalTabs}>
          <button 
            type="button"
            className={`${styles.terminalTab} ${activeTab === "vba" ? styles.terminalTabActive : ""}`}
            onClick={() => setActiveTab("vba")}
          >
            VBA Macro
          </button>
          <button 
            type="button"
            className={`${styles.terminalTab} ${activeTab === "power" ? styles.terminalTabActive : ""}`}
            onClick={() => setActiveTab("power")}
          >
            Power Automate
          </button>
          <button 
            type="button"
            className={`${styles.terminalTab} ${activeTab === "python" ? styles.terminalTabActive : ""}`}
            onClick={() => setActiveTab("python")}
          >
            Python Pandas
          </button>
        </div>
      </div>
      <pre className={styles.terminalContent}>
        <code>{SNIPPETS[activeTab]}</code>
      </pre>
    </div>
  );
}
