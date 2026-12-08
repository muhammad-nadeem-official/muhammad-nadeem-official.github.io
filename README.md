# Muhammad Nadeem — Academic Website

Personal academic website of Muhammad Nadeem, Ph.D. researcher at the University of Science and Technology Beijing (USTB).

> **Copyright notice:** all content here (text, data, photos, design and code) is © 2026 Muhammad Nadeem, all rights reserved. Copying, reusing or republishing any of it without written permission is not allowed and may lead to strict action. See [LICENSE](LICENSE).

## How to update the website

| What to change | Where |
|---|---|
| Papers, awards, talks, courses, skills, memberships, references | `assets/js/data.js` |
| Gallery photos | add the photo to `assets/img/gallery/` (e.g. `g38.jpg`, max 1500 px wide, JPEG) and add its number to the `gallery: [...]` list in `data.js`; to remove a photo, delete its number from that list and delete the file |
| Slideshow photos | replace the files `photo1.jpg` ... `photo5.jpg` in `assets/img/slides/` (930 x 1448 px); to add or remove one, edit the `photos: [...]` list in `data.js` |
| About me text, numbers row | `index.html` |

Contact form: "Send via Gmail" opens the visitor's own Gmail with a message to nadeem72g@gmail.com already filled in; they press Send there. "Other email app" does the same with Outlook, Apple Mail, etc. No outside service or activation is needed. To change the address, edit MY_EMAIL in assets/js/main.js.

Tips: every entry in `data.js` ends with a comma; keep file names in small letters; press Ctrl + F5 after an update to clear the browser cache.

Icons: Font Awesome Free (CC BY 4.0).
