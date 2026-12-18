import { renderPageHeading } from "../components/page-heading.mjs";

export const projectsPage = {
  outputPath: "projects/index.html",
  path: "/projects/",
  title: "Projects — Lawrence Wang",
  description:
    "Selected software engineering, notebooks, and machine learning systems projects by Lawrence Wang.",
  mainClass: "page-shell page-shell--listing",
  content: `${renderPageHeading({
    title: "projects",
    lede: "for fun",
  })}

<section aria-labelledby="projects-heading">
  <h2 id="projects-heading" class="visually-hidden">Selected projects</h2>
  <ol class="entry-list entry-list--linked">
    <li class="entry">
      <article class="entry-link">
        <div class="entry__title-row">
          <h3><a class="entry__project-link" href="https://github.com/lawang24/trapfish">trapfish</a></h3>
          <span class="entry__stars" data-github-stars="lawang24/trapfish" title="GitHub stars" hidden>
            <span aria-hidden="true">★</span>
            <span class="visually-hidden">GitHub stars</span>
            <span class="entry__star-count"></span>
          </span>
        </div>
        <p>A chess engine that plays hope chess. Instead of the objectively best move, it picks the move with the highest expected score against a human at a given rating, using Maia-3 to predict what they’ll play.</p>
        <div class="entry__meta meta">
          <span>Python, PyTorch, ONNX Runtime Web</span>
        </div>
      </article>
    </li>
    <li class="entry">
      <article class="entry-link">
        <div class="entry__title-row">
          <h3><a class="entry__project-link" href="https://github.com/lawang24/stroke-highlights">stroke-highlights</a></h3>
          <span class="entry__stars" data-github-stars="lawang24/stroke-highlights" title="GitHub stars" hidden>
            <span aria-hidden="true">★</span>
            <span class="visually-hidden">GitHub stars</span>
            <span class="entry__star-count"></span>
          </span>
        </div>
        <p>Turn your tennis footage into separate forehand and backhand highlight reels. Review each detected shot, fix any mistakes, and export MP4s without the video leaving your device.</p>
        <div class="entry__meta meta">
          <span>JavaScript, FFmpeg.wasm, tennis-shot-classifier</span>
        </div>
      </article>
    </li>
    <li class="entry">
      <article class="entry-link entry__body--with-demo">
        <div>
          <div class="entry__title-row">
            <h3><a class="entry__project-link" href="https://github.com/lawang24/tennis-shot-classifier">tennis-shot-classifier</a></h3>
            <span class="entry__stars" data-github-stars="lawang24/tennis-shot-classifier" title="GitHub stars" hidden>
              <span aria-hidden="true">★</span>
              <span class="visually-hidden">GitHub stars</span>
              <span class="entry__star-count"></span>
            </span>
          </div>
          <p>Find forehands, backhands, and serves in your match footage and see when each shot happened. The video stays in your browser.</p>
          <div class="entry__meta meta">
            <span>Python, OpenCV, ONNX Runtime Web</span>
          </div>
        </div>
        <img class="entry__demo" src="/assets/tennis-shot-classifier.gif" width="720" height="315" alt="The classifier counts Fonseca’s serve and two forehands in a court-level rally.">
      </article>
    </li>
    <li class="entry">
      <article class="entry-link">
        <div class="entry__title-row">
          <h3><a class="entry__project-link" href="https://github.com/lawang24/value_iteration_demo">value_iteration_demo</a></h3>
          <span class="entry__stars" data-github-stars="lawang24/value_iteration_demo" title="GitHub stars" hidden>
            <span aria-hidden="true">★</span>
            <span class="visually-hidden">GitHub stars</span>
            <span class="entry__star-count"></span>
          </span>
        </div>
        <p>Step through value iteration on a 10×10 grid. Adjust the discount rate to see how future rewards change the best move in each square.</p>
        <div class="entry__meta meta">
          <span>JavaScript, Vite</span>
        </div>
      </article>
    </li>
    <li class="entry">
      <a class="entry-link" href="https://github.com/lawang24/lichess-woodpecker">
        <article class="entry__body entry__body--with-demo">
          <div>
            <div class="entry__title-row">
              <h3>lichess-woodpecker</h3>
              <span class="entry__stars" data-github-stars="lawang24/lichess-woodpecker" title="GitHub stars" hidden>
                <span aria-hidden="true">★</span>
                <span class="visually-hidden">GitHub stars</span>
                <span class="entry__star-count"></span>
              </span>
            </div>
            <p>Automatically assign and track the Woodpecker Method for structured chess puzzle drilling.</p>
            <div class="entry__meta meta">
              <span>FastAPI, React, PostgreSQL, NumPy</span>
            </div>
          </div>
          <img class="entry__demo" src="/assets/lichess-woodpecker.gif" width="960" height="496" alt="Playthrough of a chess puzzle in lichess-woodpecker">
        </article>
      </a>
    </li>
  </ol>
</section>`,
};
