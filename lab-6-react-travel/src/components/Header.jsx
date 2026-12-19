import styles from './Header.module.css';

const navigation = [
  { id: 'home', label: 'Главная' },
  { id: 'destinations', label: 'Направления' },
  { id: 'about', label: 'О проекте' },
];

export default function Header({ currentPage }) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a className={styles.logo} href="#home" aria-label="Дальше — на главную">
          <span className={styles.logoMark} aria-hidden="true">↗</span>
          <span>дальше</span>
        </a>
        <nav className={styles.navigation} aria-label="Основная навигация">
          {navigation.map((item) => (
            <a
              className={currentPage === item.id ? styles.activeLink : styles.link}
              href={`#${item.id}`}
              aria-current={currentPage === item.id ? 'page' : undefined}
              key={item.id}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a className={styles.contactLink} href="mailto:hello@example.com">
          Связаться <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
