# Amr Ahmed — Portfolio

<!-- A responsive, editor-inspired portfolio built with Next.js. The explorer opens projects and documents in tabs; every view has a shareable URL fragment. README uses an open layout with a concise introduction, the original-color portrait, direct CV/social links, and compact links to every other section. -->

**Live:** https://amr2054.github.io/portfolio/

## Running locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Other commands

```bash
npm run build      # production build
npm start          # serve the production build
npm run typecheck  # type-check without building
```
<!-- 
## Content -->
<!-- 
Edit `lib/portfolio-data.ts` for projects, skills, professional experience, research experience, publications, education highlights, certificates, and contact details. Content follows the supplied academic CV: the cardiac MRI graduation project appears in Projects and Research Experience, and the submitted ISMRM/ISMRT conference abstract is marked Under review. The football project and research collaboration are retained in `archivedProjects` and `archivedResearchExperience` but excluded from the live workspace. To restore them, move their entries into the corresponding active arrays. NAID, DocuQuery, and certificates remain from the existing portfolio. Summit’s description follows the professional CV. README provides two download buttons: Professional CV (`public/Amr_Ahmed_CV.pdf`) and Academic CV (`public/Amr_Ahmed_CV_academic.pdf`). The PDFs are served as supplied; the website’s UNETR++ entry uses the newer held-out test results. -->

<!-- The document views live in `components/workspace/views.tsx`; the explorer and tabs in `components/workspace/workspace.tsx`. Styling lives in `app/workspace.css` and the global theme in `app/globals.css`. -->

<!-- ## Navigation

- Use the explorer’s search to find a section or project. Sidebar, tab, and breadcrumb labels use readable section names; the Projects folder begins with All Projects.
- Up to five files can be open at once. Opening a new file at the limit replaces the active tab; selecting an already-open file switches to it.
- Use Left/Right, Home, and End in the tab bar; Delete closes the selected tab.
- Only Projects is a folder. Research and professional experience are separate files; research interests are included in Research Experience.
- Former About and Resume links now open README.
- On mobile, open the explorer with the menu button. Escape closes it.
- Browser back/forward and direct links such as `#publications`, `#research-experience`, and `#volleyball` are supported. Old section links remain compatible.
- Contact opens an email draft in the visitor's email app; it does not send mail from a backend. -->
<!-- 
## GitHub Pages

```bash
GITHUB_PAGES=true BASE_PATH=/portfolio npm run build
```

The static export goes to `out/`. The existing GitHub Actions workflow handles deployment; resume and image URLs respect the repository base path.

Organization logos used in the professional timeline are stored locally in `public/images/organizations/`; see that folder’s `SOURCES.md` for their official source URLs. -->
