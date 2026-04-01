import styles from "./SkeletonLoader.module.css";

interface SkeletonLoaderProps {
  className?: string;
}

export default function SkeletonLoader({ className = "" }: SkeletonLoaderProps) {
  return (
    <div className={`${styles.container} ${className}`}>
      <div className={styles.imageSkeleton} />
      
      <div className={styles.contentSkeleton}>
        <div className={styles.titleSkeleton} />
        
        <div className={styles.statsContainer}>
          <div className={styles.statSkeleton} />
          <div className={styles.statSkeleton} />
          <div className={styles.statSkeleton} />
        </div>
        
        <div className={styles.chartSkeleton} />
        
        <div className={styles.insightContainer}>
          <div className={styles.lineSkeleton} style={{ width: "100%" }} />
          <div className={styles.lineSkeleton} style={{ width: "90%" }} />
          <div className={styles.lineSkeleton} style={{ width: "95%" }} />
        </div>
      </div>
    </div>
  );
}
