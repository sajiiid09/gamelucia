/**
 * Built-in copy for the static pages. A `page` document in Sanity with the same
 * slug replaces these. Have the privacy policy and terms reviewed before launch.
 */
import type { Body, Page } from "./types";

let n = 0;
const key = () => `dp${++n}`;
const block = (style: string, text: string) =>
  ({ _type: "block", _key: key(), style, markDefs: [], children: [{ _type: "span", _key: key(), text, marks: [] }] }) as Body[number];
const p = (t: string) => block("normal", t);
const h2 = (t: string) => block("h2", t);

const UPDATED = "2026-12-05";

export const DEFAULT_PAGES: Record<string, Page> = {
  about: {
    slug: "about",
    title: "About GameLucia",
    intro: "GameLucia publishes game guides that are tested in the game, dated, and corrected when they stop being right.",
    updatedAt: UPDATED,
    seo: { description: "Who writes GameLucia, how guides are tested, and how corrections work." },
    body: [
      h2("What we publish"),
      p("Walkthroughs, mission help, vehicle and location guides, and maps, starting with Grand Theft Auto VI. Each guide answers one problem a player actually has, at the top of the page, before the detail."),
      h2("How guides are tested"),
      p("Every guide records the platform and game version it was tested on and the date of the last check. Screenshots and video are our own captures unless the caption credits someone else. When a patch changes something, we re-test and log the change at the bottom of the guide."),
      h2("What we will not do"),
      p("We do not publish leaks, rumours presented as fact, or guides we have not played through. If a detail cannot be verified yet, the guide says so."),
      h2("Corrections"),
      p("If something in a guide is wrong for your game, tell us through the corrections address on the contact page. Include your platform and game version. Corrections are logged in the guide's change history."),
      h2("Advertising"),
      p("GameLucia is supported by display advertising. Advertisers have no say over what we cover or what we write."),
    ],
  },
  contact: {
    slug: "contact",
    title: "Contact",
    intro: "Email is the fastest way to reach the editors. We read everything and reply to most messages within a few working days.",
    updatedAt: UPDATED,
    seo: { description: "Contact GameLucia's editors about guides, corrections or advertising." },
    body: [],
  },
  privacy: {
    slug: "privacy",
    title: "Privacy policy",
    intro: "What data GameLucia collects when you read the site, why, and the choices you have.",
    updatedAt: UPDATED,
    seo: { description: "How GameLucia handles analytics, advertising cookies, embedded video and email." },
    body: [
      h2("Reading the site"),
      p("You can read every guide without an account. Our hosting provider keeps standard server logs, such as IP address, browser and the page requested, for security and to keep the site running."),
      h2("Analytics"),
      p("When analytics are switched on we use Google Analytics 4 to understand which guides are read and how people find them. It sets cookies and collects data such as pages viewed, approximate location and device type. Where consent is required, analytics only run after you agree."),
      h2("Advertising"),
      p("When advertising is switched on, Google and its partners may use cookies to show ads, measure them and limit how often you see them. Where consent is required, personalised advertising only runs after you agree, and you can change your choice at any time. You can also manage ad personalisation in your Google account settings."),
      h2("Embedded video"),
      p("Videos are not loaded until you press play. When you do, the video is served by YouTube, which may set its own cookies under Google's privacy policy."),
      h2("Email"),
      p("If you email us, we use your address and message only to reply and to fix the guide you wrote about. We do not add you to a mailing list."),
      h2("Your rights"),
      p("Depending on where you live, you may have the right to access, correct or delete personal data we hold about you, and to object to its use. Contact us using the address on the contact page."),
      h2("Changes"),
      p("If this policy changes in a meaningful way, we will update the date on this page."),
    ],
  },
  terms: {
    slug: "terms",
    title: "Terms of use",
    intro: "The rules for using GameLucia and its content.",
    updatedAt: UPDATED,
    seo: { description: "Terms of use for GameLucia's guides, maps and other content." },
    body: [
      h2("Using our guides"),
      p("You are welcome to read, share links to and print our guides for personal use. Republishing our text, screenshots, maps or video in full or in large part requires our written permission."),
      h2("Accuracy"),
      p("We test our guides, but games change with patches and platforms behave differently. Guides are provided as is, without any guarantee that they will work in your game."),
      h2("Trademarks and game content"),
      p("Game titles, logos, artwork and other game content belong to their respective owners. GameLucia is an independent publication and is not affiliated with or endorsed by any game publisher or developer unless we say so."),
      h2("External links"),
      p("We link to other sites as sources and for further reading. We are not responsible for their content."),
      h2("Changes"),
      p("We may update these terms. The date on this page shows the latest version."),
    ],
  },
};

export const STATIC_PAGE_SLUGS = Object.keys(DEFAULT_PAGES);
