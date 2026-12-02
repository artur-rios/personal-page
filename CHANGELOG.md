# Changelog

All notable changes to the personal page are recorded in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.8.0] - 2026-12-01

### Added

- Orpheus, a music player for Windows, Linux and Android, among the featured projects on the Projects page.

## [1.7.0] - 2026-12-01

### Added

- The Java and JavaScript / TypeScript cards on the home page have a See projects link, and the Projects page can be
  filtered by those technologies.

## [1.6.0] - 2026-12-01

### Added

- Cerberus, Chimera and Hermes on the Projects page, and the e-commerce system that was my graduation project.
- The .NET Libraries project links to its documentation site.

### Changed

- The Projects page is split into Featured, Academic and Other projects. Featured lists Alexandria, Cerberus,
  Chimera, .NET Libraries, Fortuna, Heimdall, Hermes and Maestro; Academic lists the e-commerce system and the
  machine learning reconciliation MBA project.

## [1.5.1] - 2026-11-14

### Changed

- Dependency updates, with no change to the pages: Next.js 16.4.6, React Hook Form 7.92 with its resolvers 7,
  Lucide icons 1.73, and the site is built and served on Node.js 26.

## [1.5.0] - 2026-11-09

### Added

- The contact form sends your message directly instead of opening your email app. It asks for your email address, so
  replies reach you, and nothing is ever sent to that address automatically. If the message cannot be sent, the page
  shows the address to write to.

## [1.4.0] - 2026-11-08

### Added

- Professional and social media links on the Contact page: GitHub, LinkedIn, Reddit, X, Instagram
  and Letterboxd.

### Changed

- GitHub and LinkedIn are no longer in the menu and the footer, and are now on the Contact page.

## [1.3.0] - 2026-11-01

### Added

- A Support page, linked from the menu and the footer, with ways to sponsor the work through
  Buy Me a Coffee and GitHub Sponsors.

## [1.2.1] - 2026-10-29

### Changed

- The site is served from its own server instead of Vercel, and the documentation and Lab links
  point at `docs.artur-rios.tech` and `lab.artur-rios.tech`.

## [1.2.0] - 2026-10-21

### Added

- A Lab link in the menu and the footer, to the personal lab site.

### Fixed

- The menu no longer runs into the theme and language buttons on narrower desktop screens.

## [1.1.0] - 2026-10-17

### Added

- Project pages link to the documentation site of the project as a whole, for Alexandria, Heimdall
  and Fortuna.
- A Fortuna project, with its API and UI repositories, and the Heimdall UI repository under
  Heimdall.
- Rust and Flutter / Dart cards among the technologies on the home page.
- The projects page can be filtered by technology, and the C#, Python, Rust and Flutter / Dart
  cards on the home page link to their projects.
- Project cards with a documentation site link to it.
- A resume page at `/resume`, in English and Portuguese, matching the PDF resume, with a button
  that downloads the PDF. The PDFs are served by the site itself, and the Resume links in the menu
  and the footer open the page instead of the PDF on Google Drive.

### Changed

- The JavaScript and TypeScript cards on the home page are one card, and the technology cards
  sit in two rows of three.
- The Heimdall project page moved from `/projects/heimdall-api` to `/projects/heimdall`; the old
  address redirects to it.
- The technologies subheader no longer claims professional experience for all of them, and the
  cards show up to five tags before "show more".

### Fixed

- Repository previews on project pages no longer come up blank: they load straight from GitHub
  instead of through the image optimizer.

## [1.0.0] - 2026-10-16

### Added

- The footer shows the version of the site that is running, linked to its GitHub release, in place
  of the copyright year, name and license line. Preview deployments also show the commit they were
  built from.

### Changed

- Pages are prerendered with their content, so it shows before scripts load and the light or
  dark theme no longer flashes on first paint.
- The language choice no longer adds browser history entries, so the back button leaves the page
  on the first press. English pages no longer carry `?lang=en`.
- Each page has its own title in the browser tab, and project pages their own description.
- The theme menu, the "show more" tags and the menu buttons are translated into Portuguese.
- Updated all dependencies to their latest releases.

### Fixed

- Footer links to the blog, the manifesto and the resume open the Portuguese version when the
  site is in Portuguese, and external footer links open in a new tab.
- Contact form messages containing `&`, `#` or line breaks reach the e-mail client intact.
- A typo in the Portuguese description of Alexandria UI.

[Unreleased]: https://github.com/artur-rios/personal-page/compare/v1.8.0...develop
[1.8.0]: https://github.com/artur-rios/personal-page/compare/v1.7.0...v1.8.0
[1.7.0]: https://github.com/artur-rios/personal-page/compare/v1.6.0...v1.7.0
[1.6.0]: https://github.com/artur-rios/personal-page/compare/v1.5.1...v1.6.0
[1.5.1]: https://github.com/artur-rios/personal-page/compare/v1.5.0...v1.5.1
[1.5.0]: https://github.com/artur-rios/personal-page/compare/v1.4.0...v1.5.0
[1.4.0]: https://github.com/artur-rios/personal-page/compare/v1.3.0...v1.4.0
[1.3.0]: https://github.com/artur-rios/personal-page/compare/v1.2.1...v1.3.0
[1.2.1]: https://github.com/artur-rios/personal-page/compare/v1.2.0...v1.2.1
[1.2.0]: https://github.com/artur-rios/personal-page/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/artur-rios/personal-page/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/artur-rios/personal-page/releases/tag/v1.0.0
