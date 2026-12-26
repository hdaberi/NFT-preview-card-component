# Frontend Mentor - NFT preview card component solution

This is a solution to the [NFT preview card component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/nft-preview-card-component-SbdUL_w0U). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Getting started](#getting-started)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout depending on their device's screen size
- See hover states for interactive elements

### Screenshot

![Screenshot of the NFT preview card](./screenshot.png)

### Links

- Solution URL: [GitHub repository](https://github.com/hdaberi/NFT-preview-card-component)
- Live Site URL: [GitHub Pages](https://hdaberi.github.io/NFT-preview-card-component/)

## My process

### Built with

- Semantic HTML5 markup (`main`, `article`, `h1`)
- CSS custom properties
- CSS Modules
- Flexbox
- Mobile-first workflow
- [React](https://react.dev/) - JS library
- [Vite](https://vite.dev/) - Build tool
- [pnpm](https://pnpm.io/) - Package manager
- GitHub Actions + GitHub Pages - Deployment

### What I learned

I built this challenge with React to practise my React skills.

**Component composition with `children`.** `NFTCard` is a wrapper that renders whatever is placed inside it, and `App` passes each child only the props it needs:

```jsx
const NFTCard = ({ children }) => {
    return <article className={style.NFTCard}>{children}</article>
}

<NFTCard>
    <CardImage cardImage={cardImage} imageAlt={title} />
    <CardContent title={title} description={description} price={price} timeLeft={timeLeft} />
    <CardFooter creator={creator} />
</NFTCard>
```

**Importing images in Vite.** Writing an image path as a string works in dev but breaks after `build`, because Vite only bundles files that are imported:

```jsx
import nftImage from "./assets/images/image-equilibrium.jpg"
```

**Whitespace in JSX.** A line break between text and a tag is removed in JSX, so `Creation of` followed by a link on the next line renders as "Creation ofJules Wyvern". Keeping them on one line (or using `{' '}`) fixes it.

**CSS Modules scope classes, not tags.** A bare `p { }` selector inside a `.module.css` file is still global and affected every paragraph on the page. Styling through a class (or nesting under one) keeps it local.

**Hover overlay with a pseudo-element.** The cyan layer is an `::after` on the image link. The eye icon is placed above it with `z-index`, and both are shown with the descendant selector. `:focus-visible` gives keyboard users the same effect:

```css
.ImageLink::after {
    content: "";
    position: absolute;
    inset: 0;
    opacity: 0;
    background-color: hsl(178 100% 50% / 0.5);
    transition: opacity 0.3s ease-in-out;
}

.ImageLink:hover .IconView,
.ImageLink:focus-visible .IconView {
    opacity: 1;
}
```

**Accessible images.** Decorative icons get `alt=""` so screen readers skip them, while the NFT image and the avatar get descriptive text.

### Continued development

- Getting more comfortable with CSS positioning (`position`, `z-index`, stacking order)
- Deciding when styles belong in global CSS and when in a component's module
- Practising component design and props in bigger React projects

### Useful resources

- [MDN - Descendant combinator](https://developer.mozilla.org/en-US/docs/Web/CSS/Descendant_combinator) - How `.parent:hover .child` works.
- [MDN - :focus-visible](https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible) - Making hover effects work for keyboard users too.
- [Vite - Deploying a static site](https://vite.dev/guide/static-deploy.html#github-pages) - Setting `base` and deploying to GitHub Pages.

## Getting started

```bash
pnpm install
pnpm dev      # start the dev server
pnpm build    # build for production into dist/
```

Every push to `main` is built and deployed to GitHub Pages by the workflow in `.github/workflows/deploy.yml`.

## Author

- GitHub - [@hdaberi](https://github.com/hdaberi)
