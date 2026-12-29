# Bilawal Hussain — Cybersecurity Portfolio

A responsive, static personal portfolio website with a cybersecurity-inspired dark theme. It is built with plain HTML, CSS, and JavaScript, so it can be hosted directly on GitHub Pages without a build step or framework.

## Included

- Responsive navigation and mobile menu
- About, technical skills, featured FYP, focus areas, education, and contact sections
- PCRVMS project information and supervisor credit (Eng. Nasir Ali Khan)
- Real PCRVMS screenshots supplied for the portfolio
- Compressed 45-second PCRVMS demonstration video
- GitHub links to the profile and public PCRVMS repository
- Accessibility features such as image alt text, reduced-motion support, and keyboard-friendly links

## Preview locally

You can open `index.html` directly in a browser. For a local web server, run one of these commands from this folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish with GitHub Pages

1. Sign in to the GitHub account `Bilal2356`.
2. Create a **public** repository named exactly `bilal2356.github.io`.
3. Upload the contents of this folder to the root of that repository. Upload the files and folders inside `bilawal-portfolio`, not the parent folder itself.
4. Commit the files to the `main` branch.
5. In the repository, open **Settings → Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Select branch `main` and folder `/ (root)`, then save.
8. After GitHub finishes publishing, open `https://bilal2356.github.io`.

GitHub Pages documentation: https://docs.github.com/pages/quickstart

## Before publishing

The current site intentionally avoids displaying private email addresses or phone numbers. Review and update these items in `index.html` if you want to add more personal details:

- Add your LinkedIn profile link to the navigation/contact area if desired.
- Confirm the exact wording of your education/degree and add a graduation year only if you want it public.
- Add any verified certifications and completed lab write-ups; the current site describes these as focus areas rather than claiming completed certifications or labs.
- Review the screenshots and demonstration video for any private information before making the repository public.

## Project accuracy notes

- The demonstration snapshot shows 20 software entries scanned and 58 CVE matches, with the displayed severity counts. These are results from one test environment, not a guaranteed detection rate.
- A CVE match does not itself prove that a vulnerability is exploitable or that the system is compromised.
- The public PCRVMS repository notes that Git LFS is required for the large dataset and pretrained ML model artifacts are not included in the public release. Compatible model artifacts and metadata may be required for full model-based scoring.
- API keys, SMTP passwords, and other secrets must never be added to this portfolio repository.

## File structure

```text
.
├── index.html
├── styles.css
├── script.js
├── README.md
├── .nojekyll
└── assets/
    ├── favicon.svg
    ├── images/
    │   ├── pcrvms-scan-results.jpg
    │   ├── pcrvms-vulnerability-management.webp
    │   ├── pcrvms-scheduled-scans.webp
    │   ├── pcrvms-security-reports.webp
    │   └── pcrvms-ai-assistant.webp
    └── video/
        └── pcrvms-demo.mp4
```
