import { Link, NavLink, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { person } from '../content';
import { setSound, soundOn } from '../lib/sound';
import { lenis } from '../lib/smooth';
import { isDarkMode, mountThemeSwitch } from '../lib/theme';

export function Nav() {
  const [sound, setSoundState] = useState(soundOn);
  const [dark, setDark] = useState(isDarkMode);
  const { pathname } = useLocation();

  useEffect(() => mountThemeSwitch('#theme', setDark), []);

  return (
    <header className="nav">
      <Link to="/" className="nav-mark" aria-label="Shivaji Jadhav, home" onClick={() => { if (pathname === '/') lenis ? lenis.scrollTo(0) : scrollTo({ top: 0, behavior: 'smooth' }); }}><span className="nav-name">Shivaji Jadhav</span><span className="nav-short" aria-hidden="true">SJ</span></Link>
      <nav aria-label="Pages">
        <NavLink to="/projects">Projects</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
      <button className={`nav-sound${sound ? '' : ' is-off'}`} onClick={() => { setSound(!sound); setSoundState(!sound); }} aria-pressed={sound} aria-label={sound ? 'Mute sounds' : 'Turn sounds on'}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" />{sound
          ? <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          : <path d="M16 9.5l5 5m0-5l-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />}</svg>
      </button>
      <button id="theme" type="button" className="nav-theme" aria-pressed={dark} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} title={dark ? 'Light mode' : 'Dark mode'}>
        <svg className="theme-moon" viewBox="0 0 256 256" width="17" height="17" fill="currentColor" aria-hidden="true"><path d="M233.5 137.3a12 12 0 0 0-12-3A84.1 84.1 0 0 1 121.7 34.5a12 12 0 0 0-15-15A108.8 108.8 0 0 0 49 58.9 108 108 0 0 0 200.1 210a108.8 108.8 0 0 0 39.4-57.7 12 12 0 0 0-6-15Z" /></svg>
        <svg className="theme-sun" viewBox="0 0 256 256" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="20" strokeLinecap="round" aria-hidden="true"><circle cx="128" cy="128" r="52" /><path d="M128 36V24M63 63l-9-9M36 128H24M63 193l-9 9M128 220v12M193 193l9 9M220 128h12M193 63l9-9" /></svg>
      </button>
      <a className="nav-cta" href={`mailto:${person.email}`}>Email me</a>
    </header>
  );
}
