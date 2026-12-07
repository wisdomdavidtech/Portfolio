# Wisdom David · Portfolio

**Live:** https://wisdomdavid.pages.dev · https://wisdomdavidtech.github.io/Portfolio/

Personal portfolio for Wisdom David, **Solutions Architect · AWS & DevOps · QA Automation**. A single static page: plain HTML, CSS and a little JavaScript, with no framework and no build step.

It is published to two hosts from the `main` branch, and every push updates both:

- **Cloudflare Pages** (`wisdomdavid.pages.dev`), connected to this repository through Cloudflare's GitHub app. No build command; the output folder is the repository root.
- **GitHub Pages** (`wisdomdavidtech.github.io/Portfolio`), served from `main`, root folder.

Two hosts, because some networks block GitHub Pages servers entirely while the rest of GitHub works. The Cloudflare address opens on those networks.

## The design

Dark and quiet: a near-black page, serif headlines, greys with soft light, and one centrepiece: **my cloud stack in glass**. The five layers (network, compute, data, delivery, observe and test) float as an exploded 3D model that turns slowly on its own, spins when you drag it, and pulls apart as you scroll. It is built with CSS 3D transforms, not a 3D engine, so it loads fast and runs anywhere GitHub Pages does. The lighting is worked out in a few lines of JavaScript, so the glass sides brighten and darken as the stack turns.

Project diagrams draw themselves as they scroll into view, and the USA Volleyball flow shows a request travelling through it.

## What's on the page

| Section | Content |
|---|---|
| Hero | Name, roles, short introduction, the glass cloud stack, and a **Certified** row of badges (AWS Solutions Architect – Associate, KCNA, AWS Cloud Practitioner, and the scheduled Claude certifications) so they are seen first |
| Courses | Courses and training, including Introduction to AI and LLMs (Cyberiad Labs). The certifications themselves are the badges in the hero, so they are not repeated here |
| About | Portrait, how I work, three focus areas |
| Experience | Solutions Architect and AWS Cloud/DevOps Engineer at ALLUVIUM, ICT Instructor, Robotics Mentor, education |
| Skills | Grouped by area, with QA automation marked as in progress |
| Work | The USA Volleyball AI shopping and support assistant (featured, with its flow diagram), container delivery, the stress-tested monitoring stack, the Slack migration and VPC, DevSecOps checks, and the AWS architecture proposal |
| Contact | Email, LinkedIn, GitHub, CV download |

All content comes from the current CV. The phone number and the references section are deliberately not published.

## Files

```text
index.html       all content
styles.css       the design: colours, type, glass stack, layout for desktop and phone
script.js        stack motion and lighting, mobile menu, scroll reveals, self-drawing diagrams
assets/          portrait, credential badges, CV PDF, favicon (plus images from earlier versions)
ASSET-SOURCES.md where each image comes from
.nojekyll        tells GitHub Pages to serve the files as they are
```

## Preview locally

Open `index.html` in a browser, or serve the folder:

```powershell
python -m http.server 5173
```

Then visit http://localhost:5173.

## Common edits

- **Text:** everything is in `index.html`, one `<section>` per part of the page.
- **Colours and fonts:** the tokens are at the top of `styles.css` (`:root`).
- **The glass stack:** each layer is a `.plate` in the hero, and each part on it is a `.blk` with an `--x` and `--y` position. Speed and angle are at the top of the stack code in `script.js` (`SPIN`, `BASE_RX`, `BASE_GAP`).
- **CV download:** `assets/wisdom-david-cv.pdf` is the public copy of the CV, with the phone number and the references section removed. When the CV changes, replace it with a new public copy and keep those two out.
- **Certifications:** each badge in the hero links to its Credly page. Add one by copying an `<li>` in the `.badge-list`. When the Claude exams are passed, swap that tile for the official badge and link.

## Accessibility and performance

Semantic landmarks, a skip link, alt text on every image, visible keyboard focus, and text contrast checked against the dark background. Visitors who ask their device for reduced motion get a still page: the stack stops turning, nothing slides in, and the diagrams appear already drawn. The 3D stack is decorative and hidden from screen readers. Images below the fold load lazily. The only outside requests are for Google Fonts.
