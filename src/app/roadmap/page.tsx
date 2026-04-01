import Header from "@/components/Header/Header";
import { Milestone, CheckCircle2, Circle, Clock } from "lucide-react";
import styles from "./page.module.css";

export default function RoadmapPage() {
  const roadmapItems = [
    {
      quarter: "Q1 2026",
      title: "Core Infrastructure & AI Integration",
      status: "completed",
      items: [
        "Initial browser-based image upload system",
        "Mock AI analysis pipeline",
        "Responsive web dashboard with offline history",
        "Premium glassmorphism UI rollout"
      ]
    },
    {
      quarter: "Q2 2026",
      title: "Backend Persistence & Authentication",
      status: "in-progress",
      items: [
        "User account creation & JWT authentication",
        "Encrypted PostgreSQL database for history storage",
        "PDF Report Generation for clinical export",
        "Real-time patient timeline"
      ]
    },
    {
      quarter: "Q3 2026",
      title: "Advanced Diagnostic Models",
      status: "planned",
      items: [
        "Integration of multi-lesion detection framework",
        "Glaucoma risk prediction using Optic Disc segmentation",
        "3D Macular Volume rendering via WebGL",
        "API access for third-party clinic integration"
      ]
    },
    {
      quarter: "Q4 2026",
      title: "Regulatory Compliance & Mobile",
      status: "planned",
      items: [
        "HIPAA Compliance Architecture implementation",
        "Native iOS & Android Applications",
        "CE Mark & FDA Pre-Submission preparation",
        "Multi-language support (ES, FR, DE, ZH)"
      ]
    }
  ];

  return (
    <>
      <Header />
      <main className="main-content container">
        <section className={styles.hero}>
          <div className={styles.badge}>Future Vision</div>
          <h1 className="heading-1">Project Roadmap</h1>
          <p className="text-muted">
            See where EyeScope AI is heading. We are continuously expanding our machine learning capabilities and platform features to better serve medical professionals.
          </p>
        </section>

        <section className={styles.roadmapGrid}>
          {roadmapItems.map((phase, idx) => (
            <div 
              key={idx} 
              className={`glass-panel ${styles.phaseCard} ${styles[phase.status]}`}
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className={styles.phaseHeader}>
                <div className={styles.quarterBadge}>{phase.quarter}</div>
                <div className={styles.statusBadge}>
                  {phase.status === "completed" && <><CheckCircle2 size={14} /> Completed</>}
                  {phase.status === "in-progress" && <><Clock size={14} /> In Progress</>}
                  {phase.status === "planned" && <><Circle size={14} /> Planned</>}
                </div>
              </div>
              
              <h2 className={styles.phaseTitle}>
                <Milestone size={24} className={styles.phaseIcon} />
                {phase.title}
              </h2>
              
              <ul className={styles.featureList}>
                {phase.items.map((item, i) => (
                  <li key={i} className={styles.featureItem}>
                    <span className={styles.bullet}></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      </main>
    </>
  );
}
