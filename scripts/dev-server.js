const http = require("http");
const fs = require("fs");
const path = require("path");
const { exec } = require("child_process");

const rootDir = process.cwd();
const argPort = process.argv.find((arg) => /^\d+$/.test(arg));
const port = Number(process.env.PORT || argPort || 5173);
const shouldOpen = process.argv.includes("--open");

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".ico": "image/x-icon"
};

function getPathFromUrl(urlPath) {
  let pathname = decodeURIComponent((urlPath || "/").split("?")[0]);
  if (pathname === "/") {
    pathname = "/index.html";
  }
  const candidate = path.resolve(rootDir, `.${pathname}`);
  if (!candidate.startsWith(rootDir)) {
    return null;
  }
  return candidate;
}

function sendError(res, code, message) {
  res.writeHead(code, { "Content-Type": "text/plain; charset=utf-8" });
  res.end(message);
}

const server = http.createServer((req, res) => {
  const filePath = getPathFromUrl(req.url);
  if (!filePath) {
    sendError(res, 403, "Forbidden");
    return;
  }

  fs.stat(filePath, (statErr, stat) => {
    if (statErr) {
      sendError(res, 404, "Not Found");
      return;
    }

    const resolvedPath = stat.isDirectory() ? path.join(filePath, "index.html") : filePath;
    fs.readFile(resolvedPath, (readErr, data) => {
      if (readErr) {
        sendError(res, 404, "Not Found");
        return;
      }

      const ext = path.extname(resolvedPath).toLowerCase();
      const contentType = mimeTypes[ext] || "application/octet-stream";
      res.writeHead(200, {
        "Content-Type": contentType,
        "Cache-Control": "no-store"
      });
      res.end(data);
    });
  });
});

server.listen(port, () => {
  const url = `http://localhost:${port}`;
  console.log(`Awesome List Maker dev server running at ${url}`);
  if (shouldOpen) {
    const command =
      process.platform === "win32"
        ? `start "" "${url}"`
        : process.platform === "darwin"
          ? `open "${url}"`
          : `xdg-open "${url}"`;
    exec(command, () => {
      // ignore open-browser failures
    });
  }
});

server.on("error", (error) => {
  console.error("Dev server failed:", error.message);
  process.exit(1);
});
