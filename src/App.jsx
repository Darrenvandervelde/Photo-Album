import React from 'react';
import { useState, useEffect, useRef } from 'react';
import { album } from './data/album';
import './style.css';

function Header({ open, setOpen }) {
  return (
    <header>
      <a href="#top">{album.title}</a>
      <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="music">
        ♫ Music
      </button>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <p>THE LITTLE THINGS WE KEEP</p>
      <h1>Some moments deserve to live forever.</h1>
      <p>Photographs. Memories. A little piece of our story.</p>
      <a className="enter" href="#memories">Enter the album ↓</a>
    </section>
  );
}

function Gallery({ photos, filter, setFilter, setActive }) {
  const note = album.chapters.find(chapter => chapter.title === filter)?.note;
  return (
    <section id="memories">
      <p>01 / THE GOOD TIMES</p>
      <h2>Our memories</h2>
      <nav aria-label="Album chapters">
        {['All', ...album.chapters.map(chapter => chapter.title)].map(title => (
          <button key={title} aria-pressed={filter === title} onClick={() => { setFilter(title); setActive(null); }}>
            {title === 'All' ? 'All memories' : title}
          </button>
        ))}
      </nav>
      {photos.length ? (
        <div className="gallery">
          {photos.map((photo, index) => (
            <button key={photo.src} onClick={() => setActive(index)}>
              <img loading="lazy" src={photo.src} alt={photo.alt} />
              <span>{photo.caption}</span>
            </button>
          ))}
        </div>
      ) : (
        <div className="empty">
          <h3>{filter === 'All' ? 'Your story starts here.' : filter}</h3>
          <p>{note || 'The moments that made us.'}</p>
          <small>Photographs coming soon.</small>
        </div>
      )}
    </section>
  );
}

function Chapters({ setFilter, setActive }) {
  return (
    <section className="chapters">
      <p>02 / THE CHAPTERS</p>
      {album.chapters.map((chapter, index) => (
        <article key={chapter.title}>
          <span>0{index + 1}</span>
          <div>
            <h2>{chapter.title}</h2>
            <p>{chapter.note}</p>
          </div>
          <a href="#memories" onClick={() => { setFilter(chapter.title); setActive(null); }}>Explore ↑</a>
        </article>
      ))}
    </section>
  );
}

function MusicPlayer({ open, setOpen }) {
  const match = album.spotify.match(/open\.spotify\.com\/(track|album|playlist)\/([A-Za-z0-9]+)/);
  return (
    <aside id="music" aria-label="Music player" style={{ display: open ? undefined : 'none' }}>
      <button onClick={() => setOpen(false)} aria-label="Hide music player">×</button>
      {match && (
        <iframe title="Spotify music" src={`https://open.spotify.com/embed/${match[1]}/${match[2]}`}
          width="100%" height="152" allow="encrypted-media; fullscreen; picture-in-picture" loading="lazy" />
      )}
    </aside>
  );
}

function PhotoViewer({ photos, active, setActive }) {
  const close = useRef();
  const move = direction => setActive(index => (index + direction + photos.length) % photos.length);
  useEffect(() => {
    if (active === null) return;
    const previous = document.activeElement;
    close.current?.focus();
    const key = event => {
      if (event.key === 'Escape') setActive(null);
      if (event.key === 'ArrowRight') move(1);
      if (event.key === 'ArrowLeft') move(-1);
    };
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('keydown', key); previous?.focus(); };
  }, [active === null, photos.length]);
  if (active === null) return null;
  return (
    <div className="viewer" role="dialog" aria-modal="true" aria-label="Photo viewer">
      <button ref={close} onClick={() => setActive(null)} aria-label="Close photo">×</button>
      <button onClick={() => move(-1)} aria-label="Previous photo">‹</button>
      <figure><img src={photos[active].src} alt={photos[active].alt} /><figcaption>{photos[active].caption}</figcaption></figure>
      <button onClick={() => move(1)} aria-label="Next photo">›</button>
    </div>
  );
}

export default function App() {
  const [active, setActive] = useState(null);
  const [open, setOpen] = useState(true);
  const [filter, setFilter] = useState('All');
  const photos = album.photos.filter(photo => filter === 'All' || photo.chapter === filter);
  return (
    <>
      <Header open={open} setOpen={setOpen} />
      <main id="top">
        <Hero />
        <Gallery photos={photos} filter={filter} setFilter={setFilter} setActive={setActive} />
        <Chapters setFilter={setFilter} setActive={setActive} />
        <footer><p>Made for the moments that matter.</p><a href="#top">Back to the beginning ↑</a></footer>
      </main>
      <MusicPlayer open={open} setOpen={setOpen} />
      <PhotoViewer photos={photos} active={active} setActive={setActive} />
    </>
  );
}
