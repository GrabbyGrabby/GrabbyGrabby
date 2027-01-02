import { useEffect, useState } from 'react';
import config from '../data/spotify.json';
import icons from '../data/tech-icons.json';

type Track = {
  title: string;
  artist: string;
  albumArt?: string;
  url: string;
  isPlaying: boolean;
  meta: string;
};

const hasConfig = Boolean(config.endpoint || config.lanyardUserId || (config.lastFmUser && config.lastFmApiKey));

function relativeTime(unixSeconds: number) {
  const mins = Math.max(1, Math.round((Date.now() / 1000 - unixSeconds) / 60));
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.round(hrs / 24)}d ago`;
}

export function SpotifyCard() {
  const [track, setTrack] = useState<Track | null>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>(hasConfig ? 'loading' : 'idle');

  useEffect(() => {
    if (!hasConfig) return;
    let alive = true;
    const ctrl = new AbortController();

    async function load() {
      try {
        if (config.endpoint) {
          const res = await fetch(config.endpoint, { signal: ctrl.signal });
          if (!res.ok) throw new Error('endpoint failed');
          const d = await res.json();
          if (!alive) return;
          setTrack(d?.title ? {
            title: String(d.title),
            artist: String(d.artist ?? ''),
            albumArt: d.albumArt ? String(d.albumArt) : undefined,
            url: String(d.url || config.profileUrl || 'https://open.spotify.com/'),
            isPlaying: Boolean(d.isPlaying),
            meta: d.isPlaying ? 'Listening now' : (d.playedAt ? String(d.playedAt) : 'Last played'),
          } : null);
          setStatus('ready');
          return;
        }
        if (config.lanyardUserId) {
          const res = await fetch(`https://api.lanyard.rest/v1/users/${encodeURIComponent(config.lanyardUserId)}`, { signal: ctrl.signal });
          if (!res.ok) throw new Error('lanyard failed');
          const json = await res.json();
          const sp = json?.data?.spotify;
          if (!alive) return;
          setTrack(sp ? {
            title: String(sp.song),
            artist: String(sp.artist),
            albumArt: sp.album_art_url ? String(sp.album_art_url) : undefined,
            url: `https://open.spotify.com/track/${sp.track_id}`,
            isPlaying: true,
            meta: 'Listening now',
          } : null);
          setStatus('ready');
          return;
        }
        const url = `https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks&user=${encodeURIComponent(config.lastFmUser)}&api_key=${encodeURIComponent(config.lastFmApiKey)}&format=json&limit=1`;
        const res = await fetch(url, { signal: ctrl.signal });
        if (!res.ok) throw new Error('lastfm failed');
        const json = await res.json();
        const t = json?.recenttracks?.track?.[0];
        if (!alive) return;
        const playing = t?.['@attr']?.nowplaying === 'true';
        const art = Array.isArray(t?.image) ? t.image.findLast((img: { '#text'?: string }) => img['#text'])?.['#text'] : undefined;
        setTrack(t?.name ? {
          title: String(t.name),
          artist: String(t.artist?.['#text'] ?? ''),
          albumArt: art || undefined,
          url: String(t.url || config.profileUrl || 'https://open.spotify.com/'),
          isPlaying: playing,
          meta: playing ? 'Listening now' : (t.date?.uts ? relativeTime(Number(t.date.uts)) : 'Last played'),
        } : null);
        setStatus('ready');
      } catch {
        if (alive && !ctrl.signal.aborted) setStatus('error');
      }
    }

    void load();
    const id = setInterval(() => void load(), 60_000);
    return () => {
      alive = false;
      ctrl.abort();
      clearInterval(id);
    };
  }, []);

  const href = track?.url || config.profileUrl || 'https://open.spotify.com/';

  return (
    <a className={`sp-card${track?.isPlaying ? ' is-live' : ''}`} href={href} target="_blank" rel="noreferrer" aria-label={track ? `Spotify: ${track.title} by ${track.artist}` : 'Spotify last played'}>
      <span className="sp-art" aria-hidden="true">
        {track?.albumArt ? (
          <img src={track.albumArt} alt="" width={52} height={52} crossOrigin="anonymous" />
        ) : (
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d={icons.spotify} /></svg>
        )}
      </span>
      <span className="sp-copy">
        <span className="sp-kicker">
          Spotify · {track ? track.meta : status === 'loading' ? 'Loading' : status === 'error' ? 'Unavailable' : 'Last played'}
          {track?.isPlaying && <span className="sp-bars" aria-hidden="true"><i /><i /><i /></span>}
        </span>
        <strong>{track ? track.title : status === 'loading' ? 'Checking playback...' : hasConfig ? 'Nothing played recently' : 'Not connected yet'}</strong>
        <span className="sp-sub">{track ? track.artist : hasConfig ? 'Open Spotify' : 'Connect in src/data/spotify.json'}</span>
      </span>
    </a>
  );
}
