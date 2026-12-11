# Ugolo Evidence — Portfolio

A responsive multi-page frontend developer portfolio built with HTML, CSS and JavaScript.

## Pages
- Home — introduction and four featured completed projects
- Projects — completed/live projects first, followed by projects in progress
- About — background, values and development goals
- Skills — frontend technologies and development tools
- Learning — Udemy, W3Schools, Techies Africa and the frontend roadmap
- Experience — development journey
- Contact — email, WhatsApp, GitHub and contact details

## Completed / live projects
- Expense Tracker: https://velvety-frangipane-fad65f.netlify.app/
- KenoTech Global Services: https://kenotech.netlify.app/
- MON 04: https://jade-bienenstitch-ba4ff7.netlify.app/
- Counter: https://comforting-narwhal-3a427c.netlify.app/
- Math4Kids: completed project; public demo URL has not yet been supplied.

## In progress
Pips Master Academy, Ventro, Talkora, BizFlow, Map Finder and Kigo.

## Learning platforms
- Udemy: https://www.udemy.com/
- W3Schools: https://www.w3schools.com/
- Techies Africa: https://techies.africa/

## Contact
- Email: ugoloevidence41@gmail.com
- WhatsApp: https://wa.me/2349124382983

## Customer reviews setup

The Reviews page is separate from the homepage. Customer submissions are stored as pending and are not public until an administrator approves them.

1. Create a Supabase project.
2. Open the Supabase SQL Editor and run `supabase-reviews.sql`.
3. Copy the project URL and anon/public key into `supabase-config.js`. Never use a service-role key in browser code.
4. In Supabase Authentication, create the administrator user. In that user's **app_metadata**, set `role` to `admin` (for example through the Supabase dashboard or a trusted server-side admin operation).
5. Open `admin.html` to sign in and approve or reject pending reviews.
6. The public page is `reviews.html`.

The database uses Row Level Security: anonymous visitors can submit pending reviews and read approved reviews only. Admin review access and moderation require an authenticated user whose app metadata role is admin.

Until Supabase is configured, the pages intentionally show a setup notice and do not pretend that reviews are being saved.
