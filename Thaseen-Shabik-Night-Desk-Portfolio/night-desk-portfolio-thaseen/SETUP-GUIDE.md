# Night Desk Portfolio: Setup Guide

An animated 3D developer portfolio: a desk at night with a working lamp, a computer you can power on, books that open into your sections, a résumé on the screen, a roadmap and a mini platform game.

**Download the template (ZIP):** https://drive.google.com/file/d/1-7dyV2aC6np38dPCOnhLAyrxRzIcjQX4/view?usp=sharing

**Watch the video:** https://drive.google.com/file/d/1--TLlvYg7NNmwWcIBydmD9pUVf_ODbeO/view?usp=sharing

---

## 1. What you get

| Feature | What visitors can do |
|---|---|
| 3D night desk | Scroll to zoom into the monitor |
| Lamp and pull-cord | Switch the lights off and open the menu |
| Computer | Shuts down with the lamp; click to power on |
| Six 3D books | Click one to pull it out and read that section |
| Résumé | Opens on the 3D screen with a Download button |
| Draggable objects | Move the mug, plant, mouse and books |
| "Debug Run" | A small platform game on the monitor |
| Roadmap | Your career drawn as a road while you scroll |
| Contact desk | Drag, copy your email, open your profiles |
| Mobile layout | Phone-friendly versions of the above |

Built with React 19, TypeScript, Vite, Three.js (react-three-fiber), GSAP and Lenis.

## 2. What you need

- A computer (Windows, macOS or Linux).
- [Node.js](https://nodejs.org) 20 or newer.
- Your photo, your résumé as a PDF, and your details (section 5 has a checklist).
- For the automatic setup: **Claude Code** (terminal, or the Code tab of the Claude desktop app). This needs a paid Claude plan.
- To publish: a free [Vercel](https://vercel.com) account.

## 3. Option A: let Claude set it up (recommended)

1. Download the zip and **unzip it** into a new folder.
2. Open Claude Code **inside the unzipped `night-desk-portfolio` folder**.
3. Fill in the checklist in section 5, and put your photo and résumé PDF in a folder named `my-files` inside the project.
4. Copy the setup prompt below (also in `PROMPT.md`), paste it into Claude and add your details at the bottom.
5. Claude edits your content, replaces the files, builds the site and shows you a preview.
6. Check every section. Tell Claude what to change.
7. When you are happy, tell Claude to publish. Claude asks before publishing, and you sign in to Vercel yourself.

> Always read what Claude wrote about you. Remove anything that is not true before you publish.

### The setup prompt

```
Set up this portfolio template with my details.

Read CLAUDE.md and SETUP-GUIDE.md in this folder first and follow them.

My photo and résumé PDF are in the my-files folder.

Rules:
- Use only the facts I give you or that are in my résumé. Never invent jobs, numbers,
  awards or links. If something is missing, ask me, or hide that item.
- Edit src/data.ts and the files in public/. Don't redesign anything unless I ask.
- Install, build, start a preview and check desktop and phone sizes.
- Don't publish until I say yes.

My details:
Name:
Job title:
City and country:
Email:
LinkedIn URL:
GitHub URL:
Short intro:
Main technologies:
4 results with numbers:
2-3 case studies (problem, what I did, result):
Jobs and education:
Projects (name, description, tech, repo link):
Career milestones (year, title, place, one line):
Award (or none):
What roles I'm open to:
```

**Using Claude chat instead of Claude Code?** You can upload the zip and this guide and paste the same prompt. Claude can prepare the edited files, but you will have to run the build and publish steps yourself (section 4).

## 4. Option B: set it up by hand

```bash
npm install
npm run dev
```

Open the address it prints (usually http://localhost:5173). Changes appear as you save.

Then:

1. Edit `src/data.ts` (section 6).
2. Replace the files in `public/` (section 7).
3. Run `npm run build` and `npm run preview` to check the final version.
4. Publish (section 9).

## 5. Checklist: collect this first

- Name, job title, city, time zone
- Email, LinkedIn URL, GitHub URL
- One or two sentences introducing yourself
- Main technologies (about 5)
- 4 results with numbers (for example "−40% load time")
- 2 or 3 case studies: problem, what you did, result
- Jobs and education
- 2 projects with repository links
- Up to 8 career milestones
- Skills grouped by area
- A square photo (600×600 or larger)
- Your résumé as a **one-page** PDF

## 6. Editing `src/data.ts`

All your text is in this one file.

| Block | Controls | Keep in mind |
|---|---|---|
| `profile` | Name, role, location, links, intro | `timezone` looks like `Asia/Kolkata` or `Europe/London` |
| `site` | Browser tab title, search and link-preview text, site address | Set `url` after your first publish, then publish again |
| `signature` | Handwritten signature everywhere | Short names look best |
| `copy` | Headlines, section intros, desk note, year | One sentence each |
| `about` | "About me" book pages and award | 2 short paragraphs, 4 values; `award: ""` hides it |
| `screenCode` | Code typed on the monitor | 3 entries, short values |
| `metrics` | The 4 big numbers | Exactly 4 |
| `caseStudies` | "Selected work" cards and book | 3 is ideal; 5 diagram steps; short labels. Each `id` must be unique |
| `experience` | Book pages | First entry is your main job (up to 5 bullet points) |
| `projects` | Project gallery | First is the large card; `image: ""` shows a chat mock-up |
| `moreRepos` | "More on GitHub" card | About 4 |
| `bookCovers` | Titles and colours of the books | Do not rename the keys |
| `journey` | Roadmap | 8 entries looks best |
| `skills` | Skills section and book | 5 groups |

**Book pages have a fixed size.** If text is cut off, shorten it.

**Never publish sample numbers or made-up experience as your own.**

## 7. Files to replace in `public/`

| File | What it is | Size |
|---|---|---|
| `resume.pdf` | Your résumé | 1 page |
| `images/resume-page.png` | Picture of that page, shown on the 3D screen | made by the script below |
| `images/profile.png` | Your photo | square |
| `images/project-sample.png` | Project screenshot (path is set in `projects`) | 1280×800 |
| `favicon.png` | Browser tab icon | 128×128 |
| `og-image.png` | Preview image when your link is shared | 1200×630 |

To make `resume-page.png` from your PDF (needs Python):

```bash
pip install pymupdf
python scripts/resume_to_image.py
```

No Python? Export page 1 of your PDF as a PNG with any tool and save it with that name.

## 8. Changing the look

- **Colours:** edit the variables at the top of `src/index.css` (`--bg`, `--warm`, `--cool`, `--mint`).
- **Fonts:** change the Google Fonts link in `index.html` and the `--font-...` variables.
- **Signature style:** change the font in `src/signature.ts`.
- **3D scene:** the model is `public/models/night-desk.glb`. You can open it in Blender. Keep the object names (`Screen`, `BookA`, `ShelfBook1`, `Lamp...`), because the code finds objects by name.

## 9. Publishing

**Vercel**

```bash
npx vercel login
npx vercel --prod
```

Accept the detected Vite settings. Copy the address you get into `site.url` in `src/data.ts`, then run `npx vercel --prod` again so link previews work.

**Netlify:** run `npm run build`, then drag the `dist` folder onto https://app.netlify.com/drop.

## 10. Before you publish

- [ ] No "Alex Carter", "Example" or "your-handle" text is left
- [ ] Every number and job is true
- [ ] Résumé opens and downloads
- [ ] All links work
- [ ] Checked on a phone
- [ ] You are comfortable with your résumé (and any phone number in it) being public

## 11. Troubleshooting

| Problem | Fix |
|---|---|
| `npm` is not recognised | Install Node.js, then reopen the terminal |
| Blank or black 3D area | Update your browser and graphics driver; try Chrome or Edge |
| Old content still shows | Hard refresh (Ctrl+Shift+R / Cmd+Shift+R) |
| Old résumé on the 3D screen | Run `scripts/resume_to_image.py` again |
| Text cut off in a book | Shorten it in `src/data.ts` |
| Build fails after editing | Look for a missing comma or quote at the line in the error |
| Link preview has no image | Set `site.url`, publish again |
| Slow on old phones | Normal for 3D; effects are already reduced on small screens |

## 12. Licence

One buyer, for your own portfolio(s) or a client's. You may change anything. You may not resell or share the template itself. Full text in `LICENSE.txt`.
