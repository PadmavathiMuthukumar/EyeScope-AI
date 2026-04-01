import Header from "@/components/Header/Header";
import { Eye, Shield, Zap, Target } from "lucide-react";
import styles from "./page.module.css";
import Link from "next/link";

export default function AboutPage() {
  const features = [
    {
      icon: <Zap size={24} />,
      title: "Real-time Analysis",
      description: "Get instantaneous feedback on uploaded OCT and fundus imagery without waiting days for manual review."
    },
    {
      icon: <Target size={24} />,
      title: "High Precision",
      description: "Our machine learning models are trained on millions of clinical scans to ensure high-confidence risk assessment."
    },
    {
      icon: <Shield size={24} />,
      title: "Secure & Private",
      description: "All processing is done with privacy in mind. No patient data is permanently stored in our database without explicit consent."
    }
  ];

  return (
    <>
      <Header />
      <main className="main-content container">
        <section className={styles.hero}>
          <div className={styles.badge}>Our Mission</div>
          <h1 className="heading-1">Democratizing Access to Expert Eye Care</h1>
          <p className="text-muted">
            EyeScope AI was built to empower clinicians, researchers, and patients with cutting-edge artificial intelligence, turning accessible imaging into actionable clinical insights.
          </p>
        </section>

        <section className={styles.contentGrid}>
          <div className={`glass-panel ${styles.mainCard}`}>
            <h2 className={styles.cardTitle}>
              <Eye className={styles.cardIcon} />
              The Problem We Solve
            </h2>
            <p className={styles.paragraph}>
              Early detection is critical when dealing with ocular diseases such as Diabetic Retinopathy, Macular Degeneration, and Glaucoma. Unfortunately, expert analysis can be expensive and inaccessible in many parts of the world.
            </p>
            <p className={styles.paragraph}>
              We bridge this gap by providing an accessible web interface that uses state-of-the-art computer vision to detect microaneurysms, hemorrhages, and drusen deposits instantly. 
            </p>
          </div>

          <div className={styles.featuresList}>
            {features.map((feature, idx) => (
              <div key={idx} className={`glass-panel ${styles.featureCard}`}>
                <div className={styles.featureIconWrapper}>
                  {feature.icon}
                </div>
                <h3 className={styles.featureTitle}>{feature.title}</h3>
                <p className={styles.featureDescription}>{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.ctaSection}>
          <div className={`glass-panel ${styles.ctaCard}`}>
            <h2>Ready to see it in action?</h2>
            <p>Experience the power of our analysis engine firsthand on the dashboard.</p>
            <Link href="/" className={styles.primaryBtn}>
              Try Demo Now
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
