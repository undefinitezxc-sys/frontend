import { useEffect, useState } from 'react';
import styles from './Destinations.module.css';
import trailImage from '../assets/trail.svg';
import lakeImage from '../assets/lake.svg';
import peaksImage from '../assets/peaks.svg';

const API_URL = 'https://api.open-meteo.com/v1/forecast?latitude=51.9581&longitude=85.9603&current=temperature_2m,wind_speed_10m&timezone=auto';

const destinations = [
  {
    title: 'Алтай',
    subtitle: 'Тропы среди больших гор',
    image: trailImage,
    alt: 'Горная тропа среди зелёных склонов',
  },
  {
    title: 'Карелия',
    subtitle: 'Лес, гранит и тихая вода',
    image: lakeImage,
    alt: 'Тихое горное озеро',
  },
  {
    title: 'Кавказ',
    subtitle: 'Дорога выше облаков',
    image: peaksImage,
    alt: 'Путешественник у подножия гор',
  },
];

export default function Destinations() {
  const [weather, setWeather] = useState(null);
  const [status, setStatus] = useState('loading');
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');

    fetch(API_URL, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('Weather request failed');
        return response.json();
      })
      .then((data) => {
        setWeather(data.current);
        setStatus('ready');
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setStatus('error');
      });

    return () => controller.abort();
  }, [retryCount]);

  return (
    <div className={styles.page}>
      <section className={styles.intro}>
        <div>
          <p className="eyebrow">Выбирай своё направление</p>
          <h1 className={styles.title}>Ближе к природе.<br /><em>Ближе к себе.</em></h1>
        </div>
        <p className={styles.introText}>
          Три идеи для поездки — от спокойной воды до троп, которые ведут выше облаков.
        </p>
      </section>

      <section className={styles.weather} aria-labelledby="weather-title" aria-live="polite">
        <div className={styles.weatherIntro}>
          <span className={styles.weatherIcon} aria-hidden="true">☼</span>
          <div>
            <p className={styles.weatherEyebrow}>Сейчас на Алтае</p>
            <h2 className={styles.weatherTitle} id="weather-title">Погода в Горно-Алтайске</h2>
          </div>
        </div>
        {status === 'loading' && <p className={styles.weatherMessage}>Загружаем текущие данные…</p>}
        {status === 'error' && (
          <div className={styles.weatherError}>
            <p>Не удалось получить данные о погоде.</p>
            <button className={styles.retryButton} type="button" onClick={() => setRetryCount((count) => count + 1)}>
              Повторить запрос
            </button>
          </div>
        )}
        {status === 'ready' && weather && (
          <div className={styles.weatherValues}>
            <p className={styles.temperature}>{Math.round(weather.temperature_2m)}<span>°C</span></p>
            <p className={styles.wind}>Ветер <strong>{Math.round(weather.wind_speed_10m)} км/ч</strong></p>
          </div>
        )}
        <span className={styles.weatherSource}>Источник · Open-Meteo API</span>
      </section>

      <section className={styles.cards} aria-label="Направления">
        {destinations.map((destination, index) => (
          <article className={styles.card} key={destination.title}>
            <img className={styles.cardImage} src={destination.image} alt={destination.alt} />
            <span className={styles.cardNumber}>0{index + 1}</span>
            <div className={styles.cardInfo}>
              <p>{destination.subtitle}</p>
              <h2>{destination.title}</h2>
            </div>
          </article>
        ))}
      </section>

      <a className={styles.backLink} href="#home">← На главную</a>
    </div>
  );
}
