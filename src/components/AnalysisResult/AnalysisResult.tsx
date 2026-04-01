"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import { AlertTriangle, CheckCircle, Info } from "lucide-react";
import styles from "./AnalysisResult.module.css";

interface AnalysisData {
  riskLevel: "Low" | "Moderate" | "High";
  riskScore: number;
  confidence: number;
  insights: string[];
  factors: { name: string; value: number }[];
}

interface AnalysisResultProps {
  data: AnalysisData;
}

export default function AnalysisResult({ data }: AnalysisResultProps) {
  const pieData = [
    { name: "Risk Score", value: data.riskScore },
    { name: "Safe", value: 100 - data.riskScore },
  ];

  const getRiskColor = (level: string) => {
    switch (level) {
      case "High": return "var(--danger)";
      case "Moderate": return "var(--warning)";
      case "Low": return "var(--success)";
      default: return "var(--primary)";
    }
  };

  const riskColor = getRiskColor(data.riskLevel);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.titleWrapper}>
          <h2 className={styles.title}>Analysis Complete</h2>
          <div 
            className={styles.badge}
            style={{ backgroundColor: `${riskColor}20`, color: riskColor, borderColor: `${riskColor}50` }}
          >
            {data.riskLevel === "High" ? <AlertTriangle size={16} /> : <CheckCircle size={16} />}
            {data.riskLevel} Risk
          </div>
        </div>
        <div className={styles.confidence}>
          <span>AI Confidence: </span>
          <strong>{data.confidence}%</strong>
        </div>
      </div>

      <div className={styles.grid}>
        {/* Main Risk Score Card */}
        <div className={`${styles.card} ${styles.scoreCard}`}>
          <h3 className={styles.cardTitle}>Global Risk Score</h3>
          <div className={styles.chartContainer}>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  <Cell fill={riskColor} />
                  <Cell fill="var(--border)" opacity={0.3} />
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--foreground)' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className={styles.scoreText} style={{ color: riskColor }}>
              {data.riskScore}%
            </div>
          </div>
        </div>

        {/* Contributing Factors Card */}
        <div className={`${styles.card} ${styles.factorsCard}`}>
          <h3 className={styles.cardTitle}>Contributing Factors</h3>
          <div className={styles.barChartContainer}>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={data.factors} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" opacity={0.5} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
                <Tooltip 
                  cursor={{ fill: 'var(--border)', opacity: 0.2 }}
                  contentStyle={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', borderRadius: '8px' }}
                />
                <Bar dataKey="value" fill="var(--primary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Clinical Insights Card */}
        <div className={`${styles.card} ${styles.insightsCard}`}>
          <h3 className={styles.cardTitle}>
            <Info size={18} className={styles.insightIcon} />
            Clinical Insights
          </h3>
          <ul className={styles.insightsList}>
            {data.insights.map((insight, idx) => (
              <li key={idx} className={styles.insightItem}>
                <span className={styles.bullet} style={{ backgroundColor: riskColor }} />
                <p>{insight}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
