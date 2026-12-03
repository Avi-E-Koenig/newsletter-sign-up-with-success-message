# Frontend Mentor - Newsletter sign-up form with success message solution

This is a solution to the [Newsletter sign-up form with success message challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/newsletter-signup-form-with-success-message-3FC1AZbNrv). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Running it locally](#running-it-locally)
  - [What I learned](#what-i-learned)
  - [Known trade-offs](#known-trade-offs)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

A newsletter sign-up form with its own validation messages. A valid email swaps the form for a success message that can be dismissed. There is no backend, so no email is sent.

### The challenge

Users should be able to:

- Add their email and submit the form
- See a success message with their email after successfully submitting the form
- See form validation messages if:
  - The field is left empty
  - The email address is not formatted correctly
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![Newsletter sign-up card at desktop width](./screenshot.jpg)

### Links

- Solution URL: [Newsletter sign-up form on Frontend Mentor](https://www.frontendmentor.io/solutions/newsletter-form-with-sass-typescript-and-accessible-validation-vqs3fcZBde)
- Repository URL: [github.com/Avi-E-Koenig/newsletter-sign-up-with-success-message](https://github.com/Avi-E-Koenig/newsletter-sign-up-with-success-message)
- Live Site URL: [avi-e-koenig.github.io/newsletter-sign-up-with-success-message](https://avi-e-koenig.github.io/newsletter-sign-up-with-success-message/)

## My process

Colors, type and shadows come from the Figma file, and so does the tablet layout. The desktop card is 928px wide in the starter JPG and 904px in Figma; I followed the JPG.

### Built with

- Semantic HTML5 markup
- Sass (modules, tokens and mixins)
- TypeScript in strict mode, compiled to one ES module, with no framework
- CSS Grid and Flexbox
- Mobile-first layout with `em` breakpoints
- GitHub Actions to build and deploy to GitHub Pages

### Running it locally

The compiled CSS and JS are not committed, so build them first. The script is an ES module, which browsers block on `file://`, so the page needs a local server:

```bash
npm ci
npm run build
npm run serve
```

`npm run build` compiles `scss/main.scss` to `css/main.css` and `src/main.ts` to `js/main.js`, the two files `index.html` loads. `npm run watch:css` and `npm run watch:js` rebuild on change.

### What I learned

**`novalidate` only turns off the browser's messages.** The Constraint Validation API still works, so the rules stay in the HTML and the script only picks the message:

```ts
function getEmailError({ validity }: HTMLInputElement): string {
  if (validity.valueMissing) return "Email address required";
  if (!validity.valid) return "Valid email required";
  return "";
}
```

`type="email"` accepts `ash@lorem`, so a `pattern` also asks for a dot in the domain.

**Errors at the right moment.** Nothing shows before the first submit. After a failed one, focus goes to the field, and the message disappears as soon as the email is valid. The field is linked to its message with `aria-describedby`, the message is a polite live region, and the error styles read `aria-invalid`.

**Focus needs a new home when content is swapped.** Submitting hides the button that had focus. The script moves focus to the success heading, and back to the email field after "Dismiss message". The heading has `tabindex="-1"`, so only the script can focus it. It is not a control, so it shows no focus ring; the button after it does.

**Gradients can't transition.** The button's hover and focus gradient is a `::before` layer that fades in with `opacity`.

### Known trade-offs

- The design's error red is 2.96:1 on white and 2.51:1 on the pink field. I used a darker red for the error text (5.73:1 and 4.86:1) and kept the original for the border.
- I kept two low-contrast colors from the design: the placeholder (3.03:1) and the white text on the hover gradient (2.85:1 to 3.11:1).
- The format check is only a first filter. A real sign-up would confirm the address with an email, as the success message says.

### Continued development

- Send the form to a real endpoint, with loading and failure states.
- Make the form work without JavaScript once there is a server to post to.

### AI Collaboration

I used [Claude Code](https://claude.com/claude-code) as a pair programmer:

- I directed the work, chose Sass and TypeScript, and decided on the darker error text and the 928px card. Claude drafted the markup, Sass, TypeScript, workflow and this README, and read the exact values from the Figma file.
- Scripted checks covered the form by keyboard and mouse in Chromium, WebKit and Firefox at three widths. A sweep from 320px to 1920px, with page zoom, landscape phones and 200% text, covered the default, error and success states. It caught titles that overflowed phones at 200% text.

## Author

- Frontend Mentor - [@Avi-E-Koenig](https://www.frontendmentor.io/profile/Avi-E-Koenig)
- GitHub - [@Avi-E-Koenig](https://github.com/Avi-E-Koenig)
