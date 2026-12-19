import styles from './About.module.css';
import trailImage from '../assets/trail.svg';

const principles = [
  {
    number: '01',
    title: 'Небольшой масштаб',
    description: 'Короткие поездки дают возможность сменить обстановку без сложной подготовки.',
  },
  {
    number: '02',
    title: 'Ближе к природе',
    description: 'Тропы, вода и горный воздух помогают на время замедлиться.',
  },
  {
    number: '03',
    title: 'В своём ритме',
    description: 'Маршрут — это приглашение исследовать, а не расписание по минутам.',
  },
];

export default function About() {
  return (
    <div className={styles.page}>
      <section className={styles.intro}>
        <div>
          <p className="eyebrow">О проекте</p>
          <h1 className={styles.title}>Путешествие начинается<br /><em>с любопытства.</em></h1>
        </div>
        <p className={styles.lead}>
          «Дальше» — идея о том, что для настоящего отдыха не обязательно уезжать далеко. Иногда достаточно выбрать тропу и выйти из привычного ритма.
        </p>
      </section>

      <section className={styles.story}>
        <img
          className={styles.image}
          src={trailImage}
          alt="Тропа через зелёную горную долину"
        />
        <div className={styles.storyCaption}>
          <p className={styles.storyEyebrow}>Не спешить</p>
          <p className={styles.storyText}>Оставить место дороге, случайной остановке и новым впечатлениям.</p>
        </div>
      </section>

      <section className={styles.principles}>
        <p className="eyebrow">Наш подход</p>
        <div className={styles.principleGrid}>
          {principles.map((principle) => (
            <article className={styles.principle} key={principle.number}>
              <span className={styles.number}>{principle.number}</span>
              <h2>{principle.title}</h2>
              <p>{principle.description}</p>
            </article>
          ))}
        </div>
      </section>

      <a className={styles.link} href="#destinations">Посмотреть направления <span aria-hidden="true">↗</span></a>
    </div>
  );
}
