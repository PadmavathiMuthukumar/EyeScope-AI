"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header/Header";
import { Clock, Download, ChevronRight, AlertTriangle, CheckCircle, Trash2 } from "lucide-react";
import styles from "./page.module.css";
import Image from "next/image";
import Link from "next/link";

interface HistoryItem {
  id: string;
  timestamp: string;
  fileName: string;
  fileSize: number;
  base64: string;
  analysis: {
    riskLevel: string;
    riskScore: number;
    confidence: number;
  };
}

export default function HistoryPage() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("uploadHistory");
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  const clearHistory = () => {
    localStorage.removeItem("uploadHistory");
    setHistory([]);
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case "High": return "var(--danger)";
      case "Moderate": return "var(--warning)";
      case "Low": return "var(--success)";
      default: return "var(--primary)";
    }
  };

  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    });
  };

  if (!mounted) return null;

  return (
    <>
      <Header />
      <main className="main-content container">
        <div className={styles.header}>
          <div className={styles.titleArea}>
            <Clock size={32} className={styles.icon} />
            <h1 className="heading-1" style={{ marginBottom: 0 }}>Upload History</h1>
          </div>
          {history.length > 0 && (
            <button className={styles.clearBtn} onClick={clearHistory}>
              <Trash2 size={16} />
              Clear History
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyIconWrapper}>
              <Clock size={48} className="text-muted" opacity={0.5} />
            </div>
            <h2>No history found</h2>
            <p className="text-muted">You haven't uploaded any eye images for analysis yet.</p>
            <Link href="/" className={styles.primaryBtn}>
              Upload Image
            </Link>
          </div>
        ) : (
          <div className={styles.historyGrid}>
            {history.map((item) => (
              <div key={item.id} className={`glass-panel ${styles.card}`}>
                <div className={styles.cardHeader}>
                  <div className={styles.thumbnailWrapper}>
                    {item.base64 ? (
                      <Image 
                        src={item.base64} 
                        alt={item.fileName}
                        fill
                        style={{ objectFit: 'cover' }}
                      />
                    ) : (
                      <div className={styles.thumbnailPlaceholder}>Image</div>
                    )}
                  </div>
                  <div className={styles.cardMeta}>
                    <h3 className={styles.fileName}>{item.fileName}</h3>
                    <span className={styles.date}>{formatDate(item.timestamp)}</span>
                  </div>
                </div>

                <div className={styles.cardBody}>
                  <div className={styles.statsRow}>
                    <div className={styles.statBox}>
                      <span className={styles.statLabel}>Risk Score</span>
                      <span className={styles.statValue} style={{ color: getRiskColor(item.analysis.riskLevel) }}>
                        {item.analysis.riskScore}%
                      </span>
                    </div>
                    
                    <div className={styles.statBox}>
                      <span className={styles.statLabel}>Confidence</span>
                      <span className={styles.statValue}>{item.analysis.confidence}%</span>
                    </div>
                  </div>

                  <div 
                    className={styles.riskBadge}
                    style={{ 
                      backgroundColor: `${getRiskColor(item.analysis.riskLevel)}15`,
                      color: getRiskColor(item.analysis.riskLevel)
                    }}
                  >
                    {item.analysis.riskLevel === "High" ? <AlertTriangle size={16} /> : <CheckCircle size={16} />}
                    {item.analysis.riskLevel} Risk
                  </div>
                </div>

                <div className={styles.cardFooter}>
                  <Link href="/" className={styles.viewLink}>
                    View Details
                    <ChevronRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </>
  );
}
