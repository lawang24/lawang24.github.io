import { spawn } from "node:child_process";
import { watch } from "node:fs";
import { readFile, stat } from "node:fs/promises";
import { createServer } from "node:http";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceRoot = path.join(projectRoot, "src");
const assetsRoot = path.join(projectRoot, "assets");
const port = Number(process.env.DEV_PORT ?? 4173);
const host = "127.0.0.1";

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".gif": "image/gif",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
};

const build = () =>
  new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ["scripts/build.mjs"], {
      cwd: projectRoot,
      stdio: "inherit",
    });

    child.once("error", reject);
    child.once("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`Build exited with code ${code}`));
    });
  });

await build();

// Live reload: browsers keep an event stream open and reload when told to.
const liveReloadPath = "/__livereload";
const liveReloadScript = `<script>new EventSource("${liveReloadPath}").onmessage = () => location.reload();</script>`;
const liveReloadClients = new Set();

const reloadBrowsers = () => {
  for (const client of liveReloadClients) client.write("data: reload\n\n");
};

const server = createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, `http://${host}`).pathname);

    if (pathname === liveReloadPath) {
      response.writeHead(200, {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      });
      response.write(": connected\n\n");
      liveReloadClients.add(response);
      request.once("close", () => liveReloadClients.delete(response));
      return;
    }

    const relativePath = pathname.endsWith("/") ? `${pathname}index.html` : pathname;
    const filePath = path.resolve(projectRoot, `.${relativePath}`);

    if (!filePath.startsWith(`${projectRoot}${path.sep}`)) {
      response.writeHead(403).end("Forbidden");
      return;
    }

    const fileStats = await stat(filePath);
    if (!fileStats.isFile()) throw new Error("Not a file");

    let body = await readFile(filePath);
    const contentType = contentTypes[path.extname(filePath)] ?? "application/octet-stream";
    if (path.extname(filePath) === ".html") {
      body = body.toString("utf8").replace("</body>", `${liveReloadScript}</body>`);
    }
    response.writeHead(200, { "Content-Type": contentType }).end(body);
  } catch {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("Not found");
  }
});

server.listen(port, host, () => {
  console.log(`Watching src/ and assets/, serving http://${host}:${port}/ with live reload`);
});

let rebuildTimer;
let buildInProgress = false;
let buildQueued = false;

const rebuild = async () => {
  if (buildInProgress) {
    buildQueued = true;
    return;
  }

  buildInProgress = true;
  console.log("Source changed; rebuilding...");

  try {
    await build();
    reloadBrowsers();
  } catch (error) {
    console.error(error.message);
  } finally {
    buildInProgress = false;
    if (buildQueued) {
      buildQueued = false;
      await rebuild();
    }
  }
};

const watcher = watch(sourceRoot, { recursive: true }, () => {
  clearTimeout(rebuildTimer);
  rebuildTimer = setTimeout(rebuild, 75);
});

// Styles and scripts are served as-is, so they only need a reload.
let assetReloadTimer;
const assetWatcher = watch(assetsRoot, { recursive: true }, () => {
  clearTimeout(assetReloadTimer);
  assetReloadTimer = setTimeout(reloadBrowsers, 75);
});

const shutdown = () => {
  clearTimeout(rebuildTimer);
  clearTimeout(assetReloadTimer);
  watcher.close();
  assetWatcher.close();
  for (const client of liveReloadClients) client.end();
  server.close(() => process.exit(0));
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
