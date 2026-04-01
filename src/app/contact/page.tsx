"use client";

import { useState } from "react";
import Header from "@/components/Header/Header";
import { Mail, MapPin, Phone, Globe, Link as LinkIcon, Send } from "lucide-react";
import styles from "./page.module.css";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: "", email: "", message: "" });
      
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      <Header />
      <main className="main-content container">
        <section className={styles.hero}>
          <div className={styles.badge}>Get in Touch</div>
          <h1 className="heading-1">Contact Us</h1>
          <p className="text-muted">
            Have questions about our AI models? Interested in clinical partnerships? We'd love to hear from you.
          </p>
        </section>

        <section className={styles.contactGrid}>
          {/* Contact Information Panel */}
          <div className={`glass-panel ${styles.infoPanel}`}>
            <h2>Contact Information</h2>
            <p className="text-muted" style={{ marginBottom: "2rem" }}>
              Reach out to our team directly through any of these channels. We typically respond within 24 hours.
            </p>
            
            <div className={styles.infoList}>
              <div className={styles.infoItem}>
                <div className={styles.iconWrapper}><Mail size={20} /></div>
                <div>
                  <h3>Email</h3>
                  <a href="mailto:hello@eyescope.ai">hello@eyescope.ai</a>
                </div>
              </div>
              
              <div className={styles.infoItem}>
                <div className={styles.iconWrapper}><MapPin size={20} /></div>
                <div>
                  <h3>Lab Location</h3>
                  <p>100 Innovation Drive,<br/>AI Research Park, CA 94107</p>
                </div>
              </div>
              
              <div className={styles.infoItem}>
                <div className={styles.iconWrapper}><Phone size={20} /></div>
                <div>
                  <h3>Phone</h3>
                  <a href="tel:+15551234567">+1 (555) 123-4567</a>
                </div>
              </div>
            </div>

            <div className={styles.socialLinks}>
              <h3>Follow Our Research</h3>
              <div className={styles.socialIcons}>
                <a href="#" className={styles.socialIcon} aria-label="Website"><Globe size={24} /></a>
                <a href="#" className={styles.socialIcon} aria-label="Links"><LinkIcon size={24} /></a>
              </div>
            </div>
          </div>

          {/* Contact Form Panel */}
          <div className={`glass-panel ${styles.formPanel}`}>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Dr. Jane Doe"
                  required 
                  className={styles.input}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email">Work Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="jane@clinic.org"
                  required 
                  className={styles.input}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message">Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help you?"
                  rows={5}
                  required 
                  className={styles.textarea}
                ></textarea>
              </div>

              <button 
                type="submit" 
                className={`${styles.submitBtn} ${isSubmitting ? styles.submitting : ""}`}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  "Sending..."
                ) : isSuccess ? (
                  "Message Sent!"
                ) : (
                  <>Send Message <Send size={18} /></>
                )}
              </button>

              {isSuccess && (
                <div className={styles.successMessage}>
                  Thank you! Your message has been sent successfully.
                </div>
              )}
            </form>
          </div>
        </section>
      </main>
    </>
  );
}
