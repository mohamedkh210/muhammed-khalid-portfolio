# Muhammed Khalid Abd Elrasoul — Electrical BIM Engineer Portfolio

A zero-dependency, high-performance interactive Electrical BIM portfolio built in a **High-Voltage Concrete & Signal Amber** industrial theme (with a 1-click **Swiss Drafting Light Mode** toggle).

## Project Structure
- `index.html` — Full multi-section portfolio (Hero with live Power Flow canvas, Capabilities, 10 Projects Master-Detail, Scripts & Automation Simulator, Interactive Electrical Lab, Experience Gantt Timeline, 60-Second Recruiter Brief & Job Matcher, Contact, CAD Title Block).
- `styles.css` — Dark Concrete & Amber + Light Swiss Drafting Paper themes, responsive desktop/mobile layout.
- `data.js` — All personal profile info, 10 projects, script demo slots, experience timeline, and recruiter matcher keywords.
- `app.js` — All interactive logic (live Canvas schematic, SVG Single-Line Diagram calculator, simulator, `Ctrl+K` command palette, lightbox).
- `assets/projects/` — High-resolution extracted project renders, 3D Revit plantrooms, Civil 3D utility key plans, and DIALux floodlighting studies.
- `assets/cv/` — Both 1-Page and 2-Page ATS-optimized PDF resumes.

## How to Add Your Script Videos (`MP4`)
1. Create a folder `assets/videos/` and drop your `.mp4` screen recordings inside (e.g., `rcp-tagging.mp4`).
2. Open `data.js`, find the matching entry in `scripts`, and set:
   ```js
   video: "assets/videos/rcp-tagging.mp4"
   ```
3. Refresh the page — clicking **Play Video Demo** plays your script inline inside the card!

## How to Publish Online for Free (2 Minutes)
- **Netlify Drop:** Drag and drop the entire `muhammed-khalid-portfolio` folder onto [app.netlify.com/drop](https://app.netlify.com/drop) to get an instant live HTTPS URL.
- **GitHub Pages / Vercel:** Push this folder to a GitHub repo and connect to Vercel or enable GitHub Pages (no build step required!).
