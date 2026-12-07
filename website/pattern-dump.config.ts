import { defineConfig } from "pattern-dump";
// PREVIEW (branch preview/kiosk, throwaway): htwoo-core's patterns as the design system, read as they are, so
// the component pages (site.kiosk) show hTWOo's real components in htwoo.io's skin.
import components from "./preview-components.json" with { type: "json" };
const H = "../htwoo-core";

// The htwoo.io website: content and config only. Its look is the htwoo theme (theme/, a git submodule used
// as a pattern package); the website has no patterns or styles of its own.

// Analytics only in what is published, as on the Hugo site (production builds only): on for `pd build`,
// off for `pd dev`. HTWOO_ANALYTICS=1 or 0 overrides it.
const analytics = process.env.HTWOO_ANALYTICS
  ? process.env.HTWOO_ANALYTICS === "1"
  : process.argv.includes("build");

// The site's address. The deploy workflow sets SITE_URL from the Pages setup: https://htwoo.io/ on n8design/htwoo
// (its custom domain), the fork's github.io address on a fork (served under a path).
const siteUrl = process.env.SITE_URL ?? "https://htwoo.io/";
// Only htwoo.io is indexed. Any other address (a fork, a preview) gets Pattern Dump's staging mode: every page
// noindex, robots.txt disallowing everything, no sitemap, no llms.txt. So a fork's deploy never competes with
// htwoo.io, and nothing fork-specific is in the code: the switch is the address the build is for.
const indexed = new URL(siteUrl).href === "https://htwoo.io/";

export default defineConfig({
  sourceDir: `${H}/src`,
  patternsDir: `${H}/src/_patterns`,
  outDir: "./dist",
  styles: { strategy: "parallel", dir: `${H}/src/styles`, entry: "htwoo.scss" },
  packages: ["@n8d/htwoo-theme"],
  themes: { dir: `${H}/themes`, default: "blue", switch: "stylesheet" },
  globalScripts: ["dialog", "nav", "pivot", "overflow", "select", "table"],
  scriptsDir: `${H}/src/ts`,
  dataDir: `${H}/src/_data`,
  helpers: `${H}/helpers/hbs`,
  documentBase: ["00-base"],
  // Served at /assets/images/; references written /images/… are rewritten there.
  assets: { strategy: "central", dir: ["./preview-assets/images", `${H}/src/fonts`] },
  site: {
    pagesDir: "./pages",
    outDir: "./site",
    url: siteUrl,
    index: indexed,
    image: "/assets/images/launch-img.jpg",
    head: analytics ? "./head.hbs" : undefined,
    tagPages: false,
    categoryPages: false,
    // The other tools' finished files, published as they are. The two builds run before `pd build`
    // (htwoo-core's `pl:publish-docs`, htwoo-react's `build-storybook`); `pd build` stops if either is missing.
    mounts: [
      { from: "../docs/htwoo-core", to: "/htwoo-core/" },
      { from: "../docs/htwoo-react", to: "/htwoo-react/" },
      // The component docs as the Hugo site built them, with the files their pages load (frozen/README.md).
      // One mount per folder: two mounts can't share a route, and the theme's files have `/`.
      // In the sitemap, as on the Hugo site; Pattern Lab's and Storybook's pages weren't.
      // PREVIEW: the frozen component docs give way to the component pages at /components/.
      { from: "./frozen/htwoo-components", to: "/htwoo-components/" },
      { from: "./frozen/assets/css", to: "/assets/css/" },
      { from: "./frozen/js", to: "/js/" },
      { from: "./frozen/images", to: "/images/" },
      // PD-WORKAROUND: F-49. Redirect pages for old URLs ending in .html, which redirectFrom can't take
      // (legacy/README.md).
      { from: "./legacy/how-to", to: "/how-to/" },
      // The favicons, the web manifest and the font provider's stylesheet, at the root.
      { from: "./theme/site-root", to: "/" },
    ],
    // hTWOo reads SharePoint's runtime properties (FEAT-KIOSK, hTWOo bugs); allowed for the preview.
    checks: { allowProperties: ["--*"] },
    kiosk: {
      path: "/components/",
      // By purpose, folders only (PD main has no components in sections yet).
      sections: [
        { title: "Foundations", folders: ["atoms/typography", "atoms/grid", "atoms/global", "atoms/icons", "design-tokens"] },
        { title: "Buttons", folders: ["atoms/buttons"] },
        { title: "Forms", folders: ["atoms/input", "atoms/validation", "molecules/forms", "molecules/form-samples", "organism/form-sample"] },
        { title: "Navigation", folders: ["molecules/menus"] },
        { title: "Overlays", folders: ["organism/dialogs", "molecules/dialogs", "atoms/tooltip"] },
        { title: "Feedback", folders: ["atoms/loading", "atoms/output"] },
        { title: "Content", folders: ["atoms/table", "molecules/accordion", "organism/accordion", "atoms/meta", "molecules/meta", "molecules/cards-elements", "organism/cards", "templates/card.grid"] },
        { title: "People", folders: ["atoms/avatar", "molecules/avatar-with-presence", "molecules/persona", "organism/facepiles"] },
        { title: "Media", folders: ["molecules/media", "organism/media", "atoms/images"] },
        { title: "Quick links", folders: ["molecules/quick-links", "organism/quick-links-grid"] },
        { title: "SharePoint & Teams", folders: ["molecules/webpart-related", "organism/pnp-search-grid", "templates/teams", "pages/teams"] },
      ],
      components,
      slugs: {
        "organism/dialogs/dialog-iframe": "dialog-iframe-organism",
        "pages/teams/teams-dashboard": "teams-dashboard-page",
        "pages/teams/teams-splash-screen": "teams-splash-screen-page",
        "pages/teams/teams-splash-screen-multi": "teams-splash-screen-multi-page",
      },
    },
    globals: {
      title: "hTWOo by N8D",
      // The main navigation, as the Hugo menu (config/_default/menus.yaml on the docs branch) had it. Written
      // by hand: a Pattern Dump entry can't be a page with children, nor list a folder's pages (finding F-26),
      // so a new how-to page needs an entry here.
      navigations: {
        main: [
          { page: "index.md", label: "Introduction" },
          { page: "getting-started.md", label: "Getting Started" },
          { page: "concepts.md", label: "Concepts" },
          // PREVIEW: the component pages.
          { href: "/components/", label: "Components" },
          {
            label: "Flavors",
            children: [
              { href: "/htwoo-core/", label: "hTWOo Core" },
              { href: "/htwoo-react/", label: "hTWOo React" },
              { href: "/htwoo-core/patterns/design-tokens-icon-overview/design-tokens-icon-overview.rendered.html", label: "hTWOo Icons" },
            ],
          },
          {
            label: "How To's",
            children: [
              { page: "how-to/svg-instead-of-icon-fonts.md" },
              { page: "how-to/how-to-spfx-angular-elements.md" },
              { page: "how-to/how-to-spfx-html.md" },
              { page: "how-to/how-to-spfx-react.md" },
            ],
          },
          { href: "https://github.com/n8design/htwoo-samples/", label: "Samples" },
          { href: "https://github.com/n8design/htwoo/", label: "Engage on GitHub" },
          {
            label: "Changelogs",
            // The packages' own changelogs on GitHub, until the site builds pages from them (finding F-02).
            children: [
              { href: "https://github.com/n8design/htwoo/blob/main/htwoo-core/CHANGELOG.md", label: "hTWOo Core - Change Log" },
              { href: "https://github.com/n8design/htwoo/blob/main/REACT-CHANGELOG.md", label: "hTWOo React - Change Log" },
            ],
          },
          { page: "case-studies/index.md", label: "Case Studies" },
          { page: "supporters/index.md", label: "Supporters" },
          { page: "code-of-conduct.md", label: "Code of Conduct" },
          { page: "license.md", label: "License" },
        ],
      },
      // The supporters, in the order the Hugo site listed them (finding F-07: kept here, not on their pages).
      supporters: [
        { name: "Solvion", logo: "/images/sponsors/solvion.svg", link: "https://www.solvion.net/" },
        { name: "Sympraxis", logo: "/images/sponsors/sympraxis.svg", link: "https://sympraxisconsulting.com" },
        { name: "Voitanos", logo: "/images/sponsors/voitanos.svg", link: "https://www.voitanos.io/" },
      ],
    },
  },
  build: { workbench: false },
});
