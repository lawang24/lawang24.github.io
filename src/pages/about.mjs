import { site } from "../site.mjs";
import { organismsPost } from "./organisms-as-artifacts.mjs";
import { escapeAttribute } from "../lib/html.mjs";

const gh = (repo) => `https://github.com/lawang24/${repo}`;

export const aboutPage = {
  outputPath: "index.html",
  path: "/",
  title: "Lawrence Wang — Software Engineer | Notebooks & ML Systems",
  mainClass: "page-shell page-shell--home",
  description:
    "Lawrence Wang is a New York City software engineer building notebooks, computational tools, and machine learning systems.",
  structuredData: {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${site.url}/`,
    mainEntity: {
      "@type": "Person",
      name: site.name,
      url: `${site.url}/`,
      jobTitle: "Software Engineer",
      sameAs: [site.github, site.linkedin],
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Princeton University",
      },
    },
  },
  content: `<section class="intro" aria-labelledby="intro-heading">
  <h1 id="intro-heading" class="intro-statement">
    I'm a NYC-based developer working on computational notebooks at Datadog. I'm currently learning more about formal verification, algorithms, and ML systems.
  </h1>
  <p class="intro-statement">
    I enjoy building applications that help with some of my hobbies:
  </p>
  <ul class="intro-list">
    <li><span class="intro-list__emoji" aria-hidden="true">🎾</span><span><a href="${gh("tennis-shot-classifier")}">tennis-shot-classifier</a> finds forehands, backhands, and serves in match footage</span></li>
    <li><span class="intro-list__emoji" aria-hidden="true">🎬</span><span><a href="${gh("stroke-highlights")}">stroke-highlights</a> turns them into highlight reels</span></li>
    <li><span class="intro-list__emoji" aria-hidden="true">🐟</span><span><a href="${gh("trapfish")}">trapfish</a> is a chess engine that plays on expected value instead of minimax</span></li>
  </ul>
  <p class="intro-statement">
    More on the <a href="/projects/">projects</a> page.
  </p>
  <p class="intro-statement">
    I also write some <a href="/blogs/">long-form content</a>, most recently
    <a href="${organismsPost.path}">${escapeAttribute(organismsPost.title)}</a>.
  </p>
  <div class="section-body prose intro__body">
    <p>
      New York City, NY ·
      <a href="mailto:lawrence.wang24@gmail.com">email</a> ·
      <a href="${site.linkedin}">linkedin</a> ·
      <a href="${site.github}">github</a>
    </p>
  </div>
</section>`,
};
