import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Destinations from './pages/Destinations';
import About from './pages/About';
import styles from './App.module.css';
import './styles/global.css';

const pages = {
  home: { title: 'Главная', component: Home },
  destinations: { title: 'Направления', component: Destinations },
  about: { title: 'О проекте', component: About },
};

function getPage() {
  const requestedPage = window.location.hash.slice(1);
  return Object.hasOwn(pages, requestedPage) ? requestedPage : 'home';
}

function App() {
  const [currentPage, setCurrentPage] = useState(getPage);
  const Page = pages[currentPage].component;

  useEffect(() => {
    function handleHashChange() {
      setCurrentPage(getPage());
      window.scrollTo(0, 0);
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.title = `${pages[currentPage].title} — Дальше`;
  }, [currentPage]);

  return (
    <div className={styles.app}>
      <Header currentPage={currentPage} />
      <main className={styles.main}>
        <Page />
      </main>
      <Footer />
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
