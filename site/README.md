# Felix Udeine: Portfolio

Personal portfolio of **Felix Udeine**, a full-stack software engineer.

**Live:** https://felix-folio.netlify.app

A fast, animated single-page site covering experience, featured case studies, live client websites, skills, awards, reviews and a working contact form. Visitors can download the resume as PDF or Word.

## Tech stack

- **React 18** + **TypeScript**, bundled with **Vite**
- **Tailwind CSS** for styling
- **Framer Motion** for animations. Visitors whose system asks for reduced motion get a calmer version.
- **lucide-react** for icons
- **Netlify** for hosting and the contact form (Netlify Forms)

## Getting started

Requires Node.js 18 or newer.

```bash
npm install
npm run dev       # local dev server at http://localhost:5173
npm run build     # type-check and build to dist/
npm run preview   # serve the production build locally
```

## Project structure

```
site/
├── index.html              # page shell, SEO/Open Graph tags, hidden Netlify form
├── netlify.toml            # build settings, resume download headers
├── public/
│   ├── profile.png         # hero portrait
│   ├── fe.png              # favicon
│   ├── images/reviews/     # reviewer avatars (240×240)
│   ├── images/live/        # Live Works screenshots (960×1500)
│   └── resume/             # Felix_Udeine_Resume.pdf / .docx
├── scripts/
│   ├── make_resume.py      # generates the Word resume
│   └── original_resume_backup.pdf
└── src/
    ├── data/content.ts     # ALL site copy lives here
    ├── components/         # one file per section, plus shared motion helpers
    ├── App.tsx             # section order
    └── index.css           # Tailwind layers and shared styles
```

## Editing content

Almost every change happens in `src/data/content.ts`. You rarely need to touch the components.

| To change… | Edit |
| --- | --- |
| Name, tagline, summary, email, phone | `profile` |
| Jobs on the timeline | `experience` (newest first). Set `current: true` on the present role. |
| Older roles in the collapsed list | `additionalExperience` |
| Featured case studies | `caseStudies` |
| Live client websites | `liveWorks`. Put a 960×1500 screenshot in `public/images/live/`. `featured: true` gives a large card. `group` sets the filter. |
| Skills | `skillGroups` |
| Reviews | `testimonials`. Put the photo in `public/images/reviews/`. `show: false` hides an entry. |
| Awards, education | `awards`, `education` |
| Social links | `socials` |
| Menu links | `nav`. Each `id` must match a section's `id`. |

To reorder or remove whole sections, edit `src/App.tsx`.

## Updating the resume

The site serves two files from `public/resume/`. Keep both in sync.

1. Edit the resume text in `scripts/make_resume.py`.
2. Generate the Word file (requires `pip install python-docx`):

   ```bash
   python scripts/make_resume.py public/resume/Felix_Udeine_Resume.docx
   ```

3. Export the PDF: open the `.docx` in Microsoft Word, choose **File → Save As → PDF**, and save it as `public/resume/Felix_Udeine_Resume.pdf`.
4. Rebuild and deploy.

## Deploying

The Netlify site has no Git repository connected. Deploys are made by uploading the built `dist/` folder.

**With the Netlify CLI:**

```bash
npm run build
npx netlify login     # first time only
npx netlify deploy --prod --no-build --dir dist --site 0de9f0ff-42dc-4c31-9caa-38aa0bc650a5
```

**Without the CLI:** run `npm run build`, then drag the `dist/` folder onto the **Deploys** page of the felix-folio project in the Netlify dashboard.

## Contact form

The form uses Netlify Forms, so it needs no backend. A hidden copy of the form in `index.html` lets Netlify detect it at deploy time. Form detection must stay enabled in the Netlify project settings.

Submissions appear in the Netlify dashboard under **Forms → contact**. To get email alerts, add a form notification under **Project configuration → Notifications**. The form only works on the deployed site, not on `localhost`.

## Contact

- **Email:** awesomefelixdev@gmail.com
- **Phone:** +1 (918) 843-5738
- **GitHub:** [Quekaey](https://github.com/Quekaey)
- **LinkedIn:** [felix-tobechukwu-u](https://www.linkedin.com/in/felix-tobechukwu-u-821768206/)
