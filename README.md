# Student Pathway

A responsive student portal built with HTML, CSS and vanilla JavaScript. It includes a demo login/registration flow, dashboard, academics, tasks, inbox, profile settings, browser storage and PWA offline caching.

## Demo login
- Username: `2BCA12`
- Password: `student123`

## Run locally
Use VS Code with the Live Server extension, or any local static web server. Open `index.html` through the server (not by double-clicking) so the service worker can register.

## Deploy to the existing GitHub Pages repository
1. Open your `sohe-website` repository.
2. Replace the existing `index.html`, `style.css`, and `script.js` files with the files from this package. Rename `app.js` to `script.js` **or** upload `app.js` and keep the `index.html` script reference as `app.js`. This package uses `app.js`.
3. Upload `manifest.json`, `service-worker.js`, and `icon.svg` to the repository root.
4. Remove the old `CNAME` file if you are not currently using a registered and configured custom domain. Keep the GitHub Pages custom domain field blank for now.
5. Commit all files to the `main` branch.
6. Open **Actions** and wait for **pages build and deployment** to complete successfully.
7. Open `https://hmntthgnn-art.github.io/sohe-website/` and hard-refresh with `Ctrl + Shift + R`.

## Important data and security notes
- This is a frontend demo. Accounts, passwords, tasks, messages, attendance percentage and profile changes are stored in this browser's `localStorage`.
- Demo authentication is not secure. Do not use real student passwords or confidential student information.
- `localStorage` is per browser and device. It does not sync between users or devices. Clearing site data can erase it.
- GitHub Pages serves static files only. For real multi-student accounts, secure authentication, shared records, backups and permissions, connect a backend such as Supabase or Firebase.
- The QR section is currently a student-ID information demo, not a scannable secure QR credential.
- PWA install prompts depend on browser support and HTTPS. The app can be installed from the browser menu if the automatic prompt is not shown.
- Offline support caches the app shell. Dynamic data is still stored locally in the browser.
