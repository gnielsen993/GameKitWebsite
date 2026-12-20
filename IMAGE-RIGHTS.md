# Public image review, 2026-12-19

The release list is [scripts/public-images.sha256](scripts/public-images.sha256). It covers 20 files including the site icon. A matching digest identifies the reviewed bytes. It cannot establish ownership.

| Use | Source and scope |
| --- | --- |
| Opening illustration | Original vector drawing in `assets/images/drawer.svg`. The archived GameDrawer drawer explosion concept inspired the arrangement. The artwork uses its own paths, shapes and system type. It embeds no image or font files. |
| App icon and four smaller icons | The press PNG matches the sibling GameKit project's `gamekit/gamekit/Assets.xcassets/AppIcon.appiconset/icon-light.png` byte for byte. The brand, touch and browser icons depict the same artwork. Press permission covers the GameDrawer icon for coverage. |
| 13 screenshots | Compared resized simulator captures to the JPEGs. The two 1.6 images correspond to `GameKit/Marketing/AppStore-1.6/raw/iphone/home-classic.png` and `math-crossword.png`. The other 11 match the subjects of the same named PNGs in local `assets/images/originals/`. Video Mode uses an empty video placeholder. No third-party video is shown. |
| Store badge | The SVG matched [Apple's file](https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg) byte for byte. One badge per page links to the [listed app](https://apps.apple.com/us/app/gamedrawer-classic-games/id6765536382). See [Apple's marketing guidelines](https://developer.apple.com/app-store/marketing/guidelines/) and the credits on the Terms page. Apple retains its rights. |

The site assumes the publisher controls the app artwork and captures and has current Apple marketing rights. Source files and a store listing alone cannot prove those agreements. Keep ownership records, contributor permissions and Apple agreements with the publisher.

The old [station photo](https://unsplash.com/photos/person-looking-at-phone-on-subway-platform-Z72auTXi2Qw) is excluded. [Unsplash terms](https://unsplash.com/terms) leave rights in recognizable people, brands and depicted works separate. No releases were found here. Deploy a fresh directory and retire the old public file and cached copies.

## Changes

Review the source, license, depicted content, required credits and permitted uses before adding or replacing an image. Record the evidence here. Update only the reviewed line with the output of `shasum -a 256 path/to/file`. Remove entries for retired files. Check the prepared directory and the page itself. Also review any new embedded artwork, remote sources or script-generated URLs separately.
