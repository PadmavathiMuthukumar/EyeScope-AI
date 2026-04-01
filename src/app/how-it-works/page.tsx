import Header from "@/components/Header/Header";
import { Upload, Cpu, FileHeart, RefreshCw } from "lucide-react";
import styles from "./page.module.css";
import Link from "next/link";

export default function HowItWorksPage() {
  const steps = [
    {
      icon: <Upload size={32} />,
      title: "1. Upload Your Image",
      description: "Securely upload an OCT or fundus scan directly into the browser. The process is fully encrypted and locally cached during analysis.",
    },
    {
      icon: <Cpu size={32} />,
      title: "2. AI Processing Engine",
      description: "Our backend utilizes a deep convolutional neural network (CNN) trained on thousands of clinically verified datasets to detect anomalies.",
    },
    {
      icon: <RefreshCw size={32} />,
      title: "3. Feature Extraction",
      description: "The AI isolates key contributing factors such as drusen volume, macular thickness, and signs of hemorrhaging to formulate a risk score.",
    },
    {
      icon: <FileHeart size={32} />,
      title: "4. Clinical Report",
      description: "Within seconds, an interactive report is generated providing a global risk score, confidence margins, and specific clinical insights.",
    }
  ];

  return (
    <>
      <Header />
      <main className="main-content container">
        <section className={styles.hero}>
          <div className={styles.badge}>Technology</div>
          <h1 className="heading-1">How EyeScope AI Works</h1>
          <p className="text-muted">
            Behind the seamless interface lies a powerful, low-latency machine learning pipeline designed for maximum accuracy and speed.
          </p>
        </section>

        <section className={styles.timeline}>
          <div className={styles.timelineLine}></div>
          
          {steps.map((step, idx) => (
            <div key={idx} className={styles.timelineItem}>
              <div className={styles.timelineNode}>
                <div className={styles.iconWrapper}>{step.icon}</div>
              </div>
              <div className={`glass-panel ${styles.timelineContent}`}>
                <h2>{step.title}</h2>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </section>
        
        <section className={styles.ctaSection}>
          <div className={`glass-panel ${styles.ctaCard}`}>
            <h2>Upload a scan to watch the AI in real-time</h2>
            <Link href="/" className={styles.primaryBtn}>
              Go to Dashboard
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
