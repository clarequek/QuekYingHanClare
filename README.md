# Clare's little corner 🌷

My personal website, built as a cozy room you can walk around in. It's where I keep my experience, projects, thoughts on product, and the skills I've picked up along the way.

**Live site:** [clarequek.netlify.app](https://clarequek.netlify.app)

## How this site came to be

I first built this website by hand. I wrote the React Native code myself, and learned how to design and build my own APIs to keep the content separate from the pages.

Since then, I've discovered the power of **vibecoding**. Now I describe what I want, sketch ideas in **Figma Make**, and build them out with **Claude Code**. The cozy room hero, the little walking version of me, and the Instagram-style photo carousels all came out of that process. It's let me spend less time fighting code and more time on the part I enjoy most: deciding what the experience should feel like.

## 🌟 What's inside

- **Home**: a cozy room with string lights, a daybed and a light switch for day and night mode, plus a tiny version of me who walks along as you scroll.
- **About**: who I am and what I care about.
- **Experience**: my internships at Monee, Under Armour and Coffee Meets Bagel, each with a swipeable photo carousel.
- **Projects**: things I've built for school and for fun.
- **Thoughts**: my take on product "delighters", told through flowers.
- **Skills**: the tools and skills I use.
- **Contact**: ways to say hi.

## 🛠️ Built with

- **Expo** and **React Native**, exported as a static website
- **Expo Router** for the pages
- **react-native-svg** for the illustrated room and the mini me
- Simple data files in `api/` for experiences, projects and skills
- **Netlify** for hosting
- **Figma Make** and **Claude Code** for designing and vibecoding

## 💻 Run it locally

```bash
npm install
npx expo start --web
```

To build the site the same way Netlify does:

```bash
npx expo export --platform web && node scripts/font-display-swap.js
```

The finished site ends up in the `dist` folder.
