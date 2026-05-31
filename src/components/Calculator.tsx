"use client";

import { useState } from "react";
import styles from "./Calculator.module.css";

interface Preset {
  name: string;
  hours: number;
  frequency: "daily" | "weekly" | "monthly";
  rate: number;
}

const PRESETS: Preset[] = [
  { name: "Monthly Payroll Collation", hours: 16, frequency: "monthly", rate: 35 },
  { name: "Weekly Inventory Reports", hours: 6, frequency: "weekly", rate: 30 },
  { name: "Daily Invoice Matching", hours: 2, frequency: "daily", rate: 25 },
  { name: "VBA Spreadsheet Cleaning", hours: 8, frequency: "weekly", rate: 40 },
];

export default function Calculator() {
  const [taskName, setTaskName] = useState("Spreadsheet Operations");
  const [hours, setHours] = useState(8);
  const [frequency, setFrequency] = useState<"daily" | "weekly" | "monthly">("weekly");
  const [rate, setRate] = useState(30);

  const handlePreset = (preset: Preset) => {
    setTaskName(preset.name);
    setHours(preset.hours);
    setFrequency(preset.frequency);
    setRate(preset.rate);
  };

  const multiplier = frequency === "daily" ? 250 : frequency === "weekly" ? 52 : 12;
  const manualHoursPerYear = hours * multiplier;
  
  // Automation reduces processing time by 98%
  const automatedHoursPerYear = Math.round(manualHoursPerYear * 0.02);
  const hoursSavedPerYear = Math.max(0, manualHoursPerYear - automatedHoursPerYear);
  const moneySavedPerYear = Math.round(hoursSavedPerYear * rate);

  return (
    <div className={styles.wrapper}>
      <h3 className={styles.title}>Calculate Your Automation ROI</h3>
      
      <div className={styles.presets}>
        {PRESETS.map((preset, idx) => (
          <button 
            key={idx} 
            type="button" 
            className={styles.presetBtn}
            onClick={() => handlePreset(preset)}
          >
            + {preset.name}
          </button>
        ))}
      </div>

      <div className={styles.layout}>
        <div className={styles.form}>
          <div className={styles.field}>
            <label className={styles.label}>
              <span>Task / Workflow Name</span>
            </label>
            <input 
              type="text" 
              className={styles.input} 
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
              placeholder="e.g. Sales Report Compilations"
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>
              <span>Hours Spent Per Run</span>
              <span className={styles.labelVal}>{hours} hrs</span>
            </label>
            <input 
              type="range" 
              min="1" 
              max="40" 
              className={styles.slider} 
              value={hours}
              onChange={(e) => setHours(Number(e.target.value))}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>
              <span>Frequency</span>
            </label>
            <select 
              className={styles.input}
              value={frequency}
              onChange={(e) => setFrequency(e.target.value as "daily" | "weekly" | "monthly")}
            >
              <option value="daily">Daily (250x / year)</option>
              <option value="weekly">Weekly (52x / year)</option>
              <option value="monthly">Monthly (12x / year)</option>
            </select>
          </div>

          <div className={styles.field}>
            <label className={styles.label}>
              <span>Labor Rate (per hour)</span>
              <span className={styles.labelVal}>${rate}</span>
            </label>
            <input 
              type="range" 
              min="15" 
              max="150" 
              className={styles.slider} 
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
            />
          </div>
        </div>

        <div className={styles.results}>
          <div>
            <div className={styles.resultTitle}>Annual Cost Savings</div>
            <div className={styles.resultBigNumber}>${moneySavedPerYear.toLocaleString()}</div>
          </div>

          <div>
            <div className={styles.resultTitle}>Annual Time Reclaimed</div>
            <div className={styles.resultHours}>{hoursSavedPerYear.toLocaleString()} hrs</div>
          </div>

          <div className={styles.comparison}>
            <div className={styles.compareBarLabel}>
              <span>Manual Time Spent</span>
              <span>{manualHoursPerYear} hrs/yr</span>
            </div>
            <div className={styles.compareBarContainer}>
              <div className={styles.compareBarFillManual} style={{ width: "100%" }} />
            </div>

            <div className={styles.compareBarLabel}>
              <span>Automated Time Spent</span>
              <span>{automatedHoursPerYear} hrs/yr</span>
            </div>
            <div className={styles.compareBarContainer}>
              <div className={styles.compareBarFillAuto} style={{ width: `${Math.max(2, (automatedHoursPerYear / manualHoursPerYear) * 100)}%` }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
