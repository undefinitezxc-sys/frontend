import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <a className={styles.brand} href="#home">↗ дальше</a>
      <span className={styles.note}>Маршруты для тех, кто хочет быть ближе к природе</span>
      <span className={styles.year}>2026</span>
    </footer>
  );
}
