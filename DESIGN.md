---
name: GameDrawer website
description: Deep black, warm white and real app screens for a calm drawer of classic games.
colors:
  signal: "#ffca62"
  felt: "#82e1b3"
  rose: "#ffaccf"
  lilac: "#b8adff"
  shade: "rgb(0 0 0 / 72%)"
  console: "rgb(13 13 13 / 95%)"
  accent: "#191919"
  accent-hover: "#545454"
  bg: "#faf9f6"
  surface: "#efeeeb"
  text: "#171717"
  muted: "#595854"
  line: "#d5d4d0"
  panel: "#000000"
  panel-text: "#faf9f6"
  panel-muted: "#bcbab6"
  panel-raised: "#181818"
  panel-line: "#2b2b2b"
  panel-edge: "#424242"
  on-accent: "#ffffff"
  focus: "#0f766e"
  dark-bg: "#000000"
  dark-surface: "#181818"
  dark-text: "#faf9f6"
  dark-muted: "#afaeaa"
  dark-accent: "#f5f4f1"
  dark-accent-hover: "#c8c7c4"
  dark-line: "#363636"
  dark-focus: "#14b8a6"
rounded:
  radius: "16px"
  radius-phone: "32px"
spacing:
  xs: "4px"
  s: "8px"
  m: "16px"
  l: "24px"
  xl: "40px"
  xxl: "72px"
  section: "112px"
---

# Design System: GameDrawer website

This is the style guide for gamedrawer.lauterstar.com. It shares its system with the Stack website (FitnessTrackerWebsite). When one site changes a shared rule, change the other and both DESIGN.md files in the same week.

## Overview

The homepage follows a train ride. A monochrome station photograph sets the scene. The player tries a real Math Crossword clue and sees it again in the tour. Native screenshots stay unchanged.

Static HTML, one stylesheet and five small scripts. No framework, build step or downloaded fonts.

## Colors

The frontmatter lists the semantic palette from `assets/styles.css`. Every color in component CSS comes from a custom property on `:root`. No hex values in markup or rules.

- The homepage stays black. Document pages follow the system appearance.
- Amber marks the Math Crossword answer, tour selection and labels. Teal marks focus and the current page.
- The theme studio uses felt, rose and lilac for the backdrop, name and selection. The app tokens belong to Video Mode.

## Typography

Body stack: `-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif`. Use mono for code, equations and short labels.

Document headings use weight 600, tight tracking, balanced wrapping and a 1.08 line height. Display size is `clamp(2.7rem, 5.6vw, 5.2rem)`. Section headings use `clamp(2rem, 4vw, 3.6rem)`. Body text is 17px at 1.6, and 16px on phones. Buttons use weight 650. Captions and notes use the muted role.

Homepage display type uses Avenir Next Condensed with Arial Narrow, Impact and the system stack as fallbacks. Set it in capitals at weight 850. Keep headlines short.

## Layout

Keep the 1160px container and 24px gutters. The platform photo spans the viewport. Follow it with the tour, screenshot strip, Video Mode, theme studio, questions and download. Documents keep the 790px reading width.

The menu folds at 920px. At 800px the opening stacks. Short or narrow screens use direct tour controls. Video Mode stacks at 740px.

## Shapes and depth

Buttons and grouped surfaces share the 16px radius. Phone screenshots use the 32px phone radius, 28px on phones. Depth comes from tone, thin lines and whitespace. No shadows on cards, no glass, no gradients on text.

The Video Mode grid fades into black. The theme studio stacks the three phones with shadows and a soft pool of color.

## Components

- **App Store badge:** every download action uses Apple's black badge, unchanged. Standard buttons are for internal pages only.
- **Buttons:** `.button.primary` pairs accent and on-accent. `.button.secondary` has a line border. 48px minimum height. On a black panel the button uses panel-text on panel.
- **Navigation:** five text links and the badge. The current page gets a 2px teal underline. The header stays in view. On phones, Menu opens a row of links. Without scripts the links stay visible.
- **Focus:** a 3px outline in the focus token, offset 5px. The skip link appears on focus.
- **Screenshot details:** `.detail-window` crops a real screenshot with `aspect-ratio` and `translateY` only. Each links to the full image and opens it in the viewer.
- **Screenshot viewer:** a native `dialog` with a sticky Close control. Escape closes it and focus returns to the link that opened it. Links work as plain image links without JavaScript.
- **Theme preview** uses three real FreeCell screenshots. Swipe or select a side screen or button. The center screen opens in the viewer.
- **Questions** use native details and summary.
- **Motion** stops under reduced motion, including the theme rotation and anchor scrolling.

## Between stops

Keep the phone visible in both crops. Credit [Lei Hwang](https://unsplash.com/photos/person-looking-at-phone-on-subway-platform-Z72auTXi2Qw) for platform.jpg, served locally under the [Unsplash License](https://unsplash.com/license). The photograph does not show GameDrawer.

The equation comes from the Math Crossword screenshot. Without scripts the opening links to the screenshot, each tour step has its own image and the three theme links open full images.

## Video Mode preview

`assets/video-mode.js` runs a playable 9 by 9 Minesweeper board inside a phone drawn with the app's Classic colors. Six buttons above the phone on small screens and beside it on desktop set `data-position` on `.vm-phone`. Each position has one `grid-template-areas` rule in the stylesheet that puts the controls opposite the video, following the app's Video Mode rules (GameKit `DESIGN.md` section 7).

Rules for this component:

- It is a preview, and the caption says so. Link to the real app screenshot beside it.
- The interactive console is hidden until the script runs. Without JavaScript the real screenshot shows in its place.
- Keep it honest to the app: six positions with the app's names, first reveal is safe, Reveal and Flag match the app's pill.
- The board is a `role="grid"` with one tab stop. Arrow keys move, Space or Enter acts, F flags. Results go to a `role="status"` line.
- The layout change uses the View Transitions API when available. It is skipped under reduced motion.
- If the app's Video Mode layouts change, update the grid rules here in the same release.

## Do and do not

- **Do** use real, unchanged app screenshots as proof. Crop and scale only.
- **Do** keep copy short and factual. Follow `STYLE.md`.
- **Do** keep focus rings, alt text, 375px layouts and reduced motion working.
- **Do** keep the home page `<title>` to the app name alone. The descriptive title lives in `og:title`, `twitter:title` and the WebSite `alternateName`.
- **Do** bump the `?v=` asset version on every page when a script or the stylesheet changes.
- **Do not** tint, recolor or redraw screenshots.
- **Do not** invent ratings, testimonials, prices or promises about future features.
- **Do not** add inline styles, inline scripts or third-party resources. The Content Security Policy allows same-origin files only.
- **Do not** add a framework, a build step or a downloaded font.
- **Do not** bring back numbered feature cards or icon tiles.

## Image assets

Screenshots come from the iPhone 17 Pro Max simulator at 1320x2868 and ship under 500KB, as JPEG at 720px wide when the PNG is larger. Originals stay in `assets/images/originals/`, which Git ignores. Give every image `width`, `height` and alt text. Images below the first screen use `loading="lazy"` and `decoding="async"`.
