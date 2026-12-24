# Living Memories

A React and Vite personal photo album with a persistent Spotify playlist.

## Start

Use Node.js 20 or newer.

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Add photographs

Put your own optimized JPG or WebP files in public/images. Edit album.photos in src/main.jsx:

```js
{src: import.meta.env.BASE_URL + 'images/first-day.webp', alt: 'Two people walking on the beach', caption: 'Our first adventure', chapter: 'The beginning'}
```

Supported chapters are The beginning, The little things, Where we went, and Always and forever. Add as many photos as you like. The gallery and lightbox populate automatically.

The Spotify playlist is already configured. Playback requires visitor interaction and may be restricted by Spotify or browser policies.

Do not upload private photographs to a public repository unless you intend them to be publicly accessible. No personal photographs are bundled. Build and browser playback should be verified locally before publishing.
