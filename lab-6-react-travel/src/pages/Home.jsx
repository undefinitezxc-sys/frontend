import styles from './Home.module.css';
import heroImage from '../assets/hero.svg';
import trailImage from '../assets/trail.svg';
import lakeImage from '../assets/lake.svg';
import peaksImage from '../assets/peaks.svg';

const featuredRoutes = [
  {
    number: '01',
    name: 'Горные тропы',
    place: 'Алтай',
    image: trailImage,
    alt: 'Пешеходная тропа в горах',
  },
  {
    number: '02',
    name: 'Тихая вода',
    place: 'Карелия',
    image: lakeImage,
    alt: 'Озеро отражает альпийские вершины',
  },
  {
    number: '03',
    name: 'Дальше к вершинам',
    place: 'Кавказ',
    image: peaksImage,
    alt: 'Путешественник идёт к горному хребту',
  },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Путешествия ближе, чем кажется</p>
          <h1 className={styles.title}>Найди своё <em>место</em> силы</h1>
          <p className={styles.description}>
            Небольшие поездки, красивые маршруты и время, которое можно провести в своём ритме.
          </p>
          <a className={styles.primaryButton} href="#destinations">
            Выбрать направление <span aria-hidden="true">↗</span>
          </a>
          <div className={styles.heroNote}>
            <span className={styles.noteMark} aria-hidden="true">✳</span>
            <span>Маршруты для неспешных выходных</span>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <img
            className={styles.heroImage}
            src={heroImage}
            alt="Путешественники идут по горной тропе"
          />
          <div className={styles.imageCaption}>
            <span>Лето начинается за городом</span>
            <span>↗ Алтай</span>
          </div>
        </div>
      </section>

      <section className={styles.routes} id="projects">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>Под настроение</p>
            <h2 className={styles.sectionTitle}>Куда отправимся?</h2>
          </div>
          <a className={styles.textLink} href="#destinations">Все направления <span aria-hidden="true">↗</span></a>
        </div>
        <div className={styles.routeGrid}>
          {featuredRoutes.map((route) => (
            <a className={styles.routeCard} href="#destinations" key={route.number}>
              <img className={styles.routeImage} src={route.image} alt={route.alt} />
              <span className={styles.routeNumber}>{route.number}</span>
              <div className={styles.routeInfo}>
                <span className={styles.routePlace}>{route.place}</span>
                <h3 className={styles.routeName}>{route.name}</h3>
              </div>
              <span className={styles.routeArrow} aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </section>

      <section className={styles.aboutStrip}>
        <p className={styles.aboutEyebrow}>Меньше спешки. Больше пути.</p>
        <a className={styles.textLink} href="#about">О проекте <span aria-hidden="true">↗</span></a>
      </section>
    </div>
  );
}
