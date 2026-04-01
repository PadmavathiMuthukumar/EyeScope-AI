"use client";

import { useState } from "react";
import Header from "@/components/Header/Header";
import UploadDropzone from "@/components/UploadDropzone/UploadDropzone";
import ImagePreview from "@/components/ImagePreview/ImagePreview";
import SkeletonLoader from "@/components/SkeletonLoader/SkeletonLoader";
import AnalysisResult from "@/components/AnalysisResult/AnalysisResult";
import styles from "./page.module.css";
import { AlertCircle } from "lucide-react";

export default function Dashboard() {
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<any | null>(null);

  const handleFileSelect = async (selectedFile: File) => {
    setFile(selectedFile);
    setIsProcessing(true);
    setError(null);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("image", selectedFile);

      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to analyze image");
      }

      const { data } = await response.json();
      setResult(data);
      
      // Save to localStorage for History page
      const history = JSON.parse(localStorage.getItem("uploadHistory") || "[]");
      const newHistoryItem = {
        ...data,
        previewUrl: URL.createObjectURL(selectedFile) // Note: this URL revokes on refresh, storing base64 would be better for real history, but we'll use placeholder or base64
      };
      
      // Convert to base64 for persistent history (simplified for demo)
      const reader = new FileReader();
      reader.onloadend = () => {
        newHistoryItem.base64 = reader.result as string;
        localStorage.setItem("uploadHistory", JSON.stringify([newHistoryItem, ...history].slice(0, 50)));
      };
      reader.readAsDataURL(selectedFile);

    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleClear = () => {
    setFile(null);
    setResult(null);
    setError(null);
  };

  return (
    <>
      <Header />
      <main className="main-content container">
        <div className={styles.intro}>
          <h1 className="heading-1">Medical Eye Image Analysis</h1>
          <p className="text-muted">
            Upload an optical coherence tomography (OCT) or fundus image to receive an instant, AI-driven risk assessment and clinical insights.
          </p>
        </div>

        <section className={`glass-panel ${styles.uploadSection}`}>
          {!file ? (
            <UploadDropzone onFileSelect={handleFileSelect} />
          ) : (
            <ImagePreview 
              file={file} 
              onClear={handleClear} 
              isProcessing={isProcessing} 
            />
          )}

          {error && (
            <div className={styles.errorAlert}>
              <AlertCircle size={20} />
              <p>{error}</p>
            </div>
          )}
        </section>

        {isProcessing && !result && (
          <section className={styles.resultsSection}>
            <SkeletonLoader />
          </section>
        )}

        {result && !isProcessing && (
          <section className={styles.resultsSection}>
            <AnalysisResult data={result.analysis} />
          </section>
        )}
      </main>
    </>
  );
}
