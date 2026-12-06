# Wisdom David · Portfolio

**Live:** https://wisdomdavidtech.github.io/Portfolio/

Personal portfolio for Wisdom David, **Solutions Architect · AWS & DevOps · QA Automation**. A single static page: plain HTML, CSS and a little JavaScript, with no framework and no build step. GitHub Pages serves it straight from the `main` branch.

## The design

Dark and quiet: a near-black page, serif headlines, greys with soft light, and one centrepiece: **my cloud stack in glass**. The five layers (network, compute, data, delivery, observe and test) float as an exploded 3D model that turns slowly on its own, spins when you drag it, and pulls apart as you scroll. It is built with CSS 3D transforms, not a 3D engine, so it loads fast and runs anywhere GitHub Pages does. The lighting is worked out in a few lines of JavaScript, so the glass sides brighten and darken as the stack turns.

Project diagrams draw themselves as they scroll into view, and the USA Volleyball flow shows a request travelling through it.

## What's on the page

| Section | Content |
|---|---|
| Hero | Name, roles, short introduction, the glass cloud stack, tools |
| About | Portrait, how I work, three focus areas, highlights in numbers |
| Work | The USA Volleyball AI shopping and support assistant (featured, with its flow diagram), container delivery, the stress-tested monitoring stack, the Slack migration and VPC, DevSecOps checks, and the AWS architecture proposal |
| Experience | Solutions Architect and AWS Cloud/DevOps Engineer at ALLUVIUM, ICT Instructor (NYSC), Robotics Mentor, education |
| Skills | Grouped by area, with QA automation marked as in progress |
| Credentials | AWS Solutions Architect – Associate, KCNA, AWS Cloud Practitioner, the scheduled Anthropic certifications, and courses |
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
- **CV download:** replace `assets/wisdom-david-cv.pdf` with the public version of the CV (without phone number or references).
- **Credentials:** each card links to its Credly page. Add one by copying a `.cert` block.

## Accessibility and performance

Semantic landmarks, a skip link, alt text on every image, visible keyboard focus, and text contrast checked against the dark background. Visitors who ask their device for reduced motion get a still page: the stack stops turning, nothing slides in, and the diagrams appear already drawn. The 3D stack is decorative and hidden from screen readers. Images below the fold load lazily. The only outside requests are for Google Fonts.
