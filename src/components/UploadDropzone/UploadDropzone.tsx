import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { UploadCloud, FileImage, AlertCircle } from "lucide-react";
import styles from "./UploadDropzone.module.css";

interface UploadDropzoneProps {
  onFileSelect: (file: File) => void;
  disabled?: boolean;
}

export default function UploadDropzone({ onFileSelect, disabled }: UploadDropzoneProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0 && !disabled) {
        onFileSelect(acceptedFiles[0]);
      }
    },
    [onFileSelect, disabled]
  );

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: {
      "image/jpeg": [".jpeg", ".jpg"],
      "image/png": [".png"],
      "image/webp": [".webp"],
    },
    maxFiles: 1,
    disabled,
  });

  return (
    <div
      {...getRootProps()}
      className={`${styles.dropzone} ${isDragActive ? styles.active : ""} ${
        isDragReject ? styles.reject : ""
      } ${disabled ? styles.disabled : ""}`}
    >
      <input {...getInputProps()} />
      <div className={styles.iconContainer}>
        {isDragReject ? (
          <AlertCircle size={48} className={styles.iconReject} />
        ) : isDragActive ? (
          <UploadCloud size={48} className={styles.iconActive} />
        ) : (
          <FileImage size={48} className={styles.iconBase} />
        )}
      </div>

      <div className={styles.textContainer}>
        {isDragReject ? (
          <p className={styles.titleReject}>Unsupported file format</p>
        ) : isDragActive ? (
          <p className={styles.titleActive}>Drop your image here...</p>
        ) : (
          <>
            <p className={styles.title}>
              Drag & drop an eye image here, or <span>browse</span>
            </p>
            <p className={styles.subtitle}>Supports JPEG, PNG, WEBP</p>
          </>
        )}
      </div>
    </div>
  );
}
