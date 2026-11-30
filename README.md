# Deepti & Sudhanshu - cinematic wedding invitation (Next.js)

One tap on "Start Invitation" plays the whole story automatically:
palace doors -> Mushak offers the first invitation to Ganesh ji -> scroll -> families -> couple ->
Baraat -> Mehendi -> Sangeet -> Haldi -> The big day -> Bride's entry -> Groom's entry -> Varmala ->
Saat Phere -> Sindoor -> Celebration -> Bidai -> A new beginning -> invitation details and RSVP.

## 1. Add your details
Everything lives in `wedding.config.ts`: names, date, venue, parents, WhatsApp number,
each ceremony's date/time/venue, and `enabled: false` to remove a ceremony from the film.
Anything left as '' is hidden or shown as "To be announced".

## 2. Photos and music
- `public/photos/bride.jpg`, `groom.jpg`, `grandparents.jpg` (replace with the same names)
- more gallery photos: drop them in `public/photos/` and list them in `photos.gallery`
- song: `public/audio/song.m4a`

## 3. Run locally
    npm install
    npm run dev      # http://localhost:3210

## 4. Deploy on Vercel
Push this folder to GitHub and import it at vercel.com/new (framework: Next.js, no settings needed),
or run `npx vercel --prod` from this folder.

`_old-static/` is the earlier scroll version, kept only as a backup. It is not deployed.
