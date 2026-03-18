# NERG Website (Public Frontend)

This is the public website frontend for the Nano Energy Research Group (NERG), IIT Kharagpur.

## Stack

- Vite
- React
- TypeScript
- Tailwind CSS

## Local Development

```sh
npm install
npm run dev
```

## Environment Variables

Create `iitkgp-nano-lab/.env.local`:

```env
VITE_ADMIN_PANEL_URL=http://localhost:3101
```

For production, set:

```env
VITE_ADMIN_PANEL_URL=https://your-admin-domain
```

## Build

```sh
npm run build
npm run preview
```
