import { useState, useEffect } from "react";
import { X, RefreshCw } from "lucide-react";
import styles from "./ImagePreview.module.css";
import Image from "next/image";

interface ImagePreviewProps {
  file: File;
  onClear: () => void;
  isProcessing?: boolean;
}

export default function ImagePreview({ file, onClear, isProcessing }: ImagePreviewProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  if (!previewUrl) return null;

  return (
    <div className={styles.container}>
      <div className={styles.imageWrapper}>
        <Image 
          src={previewUrl} 
          alt="Eye upload preview" 
          fill
          className={`${styles.image} ${isProcessing ? styles.processingImage : ""}`}
          style={{ objectFit: 'cover' }}
        />
        
        {isProcessing && (
          <div className={styles.processingOverlay}>
            <div className={styles.scannerAnimation} />
            <RefreshCw className={styles.spinner} size={32} />
            <span className={styles.processingText}>Analyzing Image...</span>
          </div>
        )}
      </div>

      <div className={styles.details}>
        <div className={styles.fileInfo}>
          <p className={styles.fileName}>{file.name}</p>
          <p className={styles.fileSize}>{(file.size / 1024 / 1024).toFixed(2)} MB</p>
        </div>
        
        {!isProcessing && (
          <button 
            type="button" 
            onClick={onClear}
            className={styles.clearBtn}
            aria-label="Remove image"
          >
            <X size={18} />
          </button>
        )}
      </div>
    </div>
  );
}
