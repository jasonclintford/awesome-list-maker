const STORAGE_KEY = "awesome-list-maker-v1";
const RESERVED_SECTIONS = new Set(["contents", "contributing", "license"]);

const PRESETS = {
  general: {
    title: "Awesome Topic",
    description: "Curated resources, tools, and references for people building in this domain.",
    categories: [
      {
        name: "Learning Resources",
        note: "Guides, documentation, and tutorials worth bookmarking.",
        items: [
          {
            title: "Roadmap.sh",
            url: "https://roadmap.sh/",
            description: "Community-maintained role-based learning paths",
            tags: "learning, roadmap"
          },
          {
            title: "freeCodeCamp",
            url: "https://www.freecodecamp.org/",
            description: "Free tutorials and long-form technical courses",
            tags: "tutorials, beginner"
          }
        ]
      },
      {
        name: "Tools",
        note: "Software and services that improve daily workflows.",
        items: [
          {
            title: "Postman",
            url: "https://www.postman.com/",
            description: "API development and testing workspace",
            tags: "api, productivity"
          },
          {
            title: "Insomnia",
            url: "https://insomnia.rest/",
            description: "Focused API design and request testing client",
            tags: "api, desktop"
          }
        ]
      },
      {
        name: "Communities",
        note: "Places to ask questions and stay current.",
        items: [
          {
            title: "Stack Overflow",
            url: "https://stackoverflow.com/",
            description: "Q&A platform for practical technical problems",
            tags: "community, q-and-a"
          },
          {
            title: "Dev.to",
            url: "https://dev.to/",
            description: "Developer writing and discussion platform",
            tags: "community, blogs"
          }
        ]
      }
    ]
  },
  frontend: {
    title: "Awesome Frontend Engineering",
    description: "Carefully selected resources for building modern and accessible web interfaces.",
    categories: [
      {
        name: "Core Platform",
        note: "Foundational browser and standards documentation.",
        items: [
          {
            title: "MDN Web Docs",
            url: "https://developer.mozilla.org/",
            description: "Authoritative reference for HTML, CSS, and JavaScript APIs",
            tags: "docs, standards"
          },
          {
            title: "Can I use",
            url: "https://caniuse.com/",
            description: "Compatibility tables for browser features",
            tags: "compatibility, browser"
          }
        ]
      },
      {
        name: "Frameworks",
        note: "Popular frontend frameworks and runtimes.",
        items: [
          {
            title: "React",
            url: "https://react.dev/",
            description: "UI library for building component-driven interfaces",
            tags: "framework, components"
          },
          {
            title: "Vue",
            url: "https://vuejs.org/",
            description: "Progressive framework with approachable templating model",
            tags: "framework, progressive"
          }
        ]
      },
      {
        name: "Accessibility",
        note: "Practical accessibility guides and audit tools.",
        items: [
          {
            title: "WAI-ARIA Authoring Practices",
            url: "https://www.w3.org/WAI/ARIA/apg/",
            description: "Pattern references for accessible component behaviors",
            tags: "a11y, standards"
          },
          {
            title: "Axe DevTools",
            url: "https://www.deque.com/axe/devtools/",
            description: "Automated accessibility checks in browser workflows",
            tags: "a11y, testing"
          }
        ]
      }
    ]
  },
  backend: {
    title: "Awesome Backend Engineering",
    description: "Curated tooling and references for API design, reliability, and service operations.",
    categories: [
      {
        name: "API Design",
        note: "Patterns and tools for clean and durable APIs.",
        items: [
          {
            title: "OpenAPI Specification",
            url: "https://swagger.io/specification/",
            description: "Standard format for describing HTTP APIs",
            tags: "api, contract"
          },
          {
            title: "JSON:API",
            url: "https://jsonapi.org/",
            description: "Spec for structuring resource-oriented JSON APIs",
            tags: "api, json"
          }
        ]
      },
      {
        name: "Observability",
        note: "Metrics, logs, traces, and incident tooling.",
        items: [
          {
            title: "OpenTelemetry",
            url: "https://opentelemetry.io/",
            description: "Vendor-neutral instrumentation framework",
            tags: "tracing, metrics"
          },
          {
            title: "Grafana",
            url: "https://grafana.com/",
            description: "Dashboards and alerting for metrics and logs",
            tags: "monitoring, dashboards"
          }
        ]
      },
      {
        name: "Datastores",
        note: "Mature and widely used storage technologies.",
        items: [
          {
            title: "PostgreSQL",
            url: "https://www.postgresql.org/",
            description: "Feature-rich relational database for production workloads",
            tags: "database, sql"
          },
          {
            title: "Redis",
            url: "https://redis.io/",
            description: "In-memory data structure store for caching and messaging",
            tags: "cache, queue"
          }
        ]
      }
    ]
  },
  ai: {
    title: "Awesome AI and LLM Engineering",
    description: "High-signal resources for building, evaluating, and shipping AI-powered software.",
    categories: [
      {
        name: "Model Providers",
        note: "Primary APIs and platforms for inference workloads.",
        items: [
          {
            title: "OpenAI Platform",
            url: "https://platform.openai.com/",
            description: "API platform for language and multimodal models",
            tags: "models, api"
          },
          {
            title: "Hugging Face",
            url: "https://huggingface.co/",
            description: "Model hub and infrastructure for open models",
            tags: "models, open source"
          }
        ]
      },
      {
        name: "Evaluation",
        note: "Measure quality, reliability, and safety before release.",
        items: [
          {
            title: "HELM",
            url: "https://crfm.stanford.edu/helm/latest/",
            description: "Benchmarking framework for language model evaluation",
            tags: "benchmarking, research"
          },
          {
            title: "LangSmith",
            url: "https://www.langchain.com/langsmith",
            description: "Tracing and evaluation workflows for LLM apps",
            tags: "observability, eval"
          }
        ]
      },
      {
        name: "Prompting and Safety",
        note: "References and practical techniques for robust outputs.",
        items: [
          {
            title: "OpenAI Cookbook",
            url: "https://cookbook.openai.com/",
            description: "Practical examples and patterns for production usage",
            tags: "prompting, examples"
          },
          {
            title: "Prompt Engineering Guide",
            url: "https://www.promptingguide.ai/",
            description: "Prompting techniques with practical walkthroughs",
            tags: "prompting, guide"
          }
        ]
      }
    ]
  }
};

const listNameInput = document.querySelector("#listName");
const listDescriptionInput = document.querySelector("#listDescription");
const presetSelect = document.querySelector("#presetSelect");
const applyPresetBtn = document.querySelector("#applyPresetBtn");
const newTemplateBtn = document.querySelector("#newTemplateBtn");
const rebuildBtn = document.querySelector("#rebuildBtn");
const downloadBtn = document.querySelector("#downloadBtn");
const importBtn = document.querySelector("#importBtn");
const importFileInput = document.querySelector("#importFileInput");
const addCategoryBtn = document.querySelector("#addCategoryBtn");
const categoryNameInput = document.querySelector("#categoryName");
const categoryNoteInput = document.querySelector("#categoryNote");
const categoryList = document.querySelector("#categoryList");
const entryCategorySelect = document.querySelector("#entryCategory");
const entryTitleInput = document.querySelector("#entryTitle");
const entryUrlInput = document.querySelector("#entryUrl");
const entryDescriptionInput = document.querySelector("#entryDescription");
const entryTagsInput = document.querySelector("#entryTags");
const addEntryBtn = document.querySelector("#addEntryBtn");
const syncBtn = document.querySelector("#syncBtn");
const copyBtn = document.querySelector("#copyBtn");
const statusMessage = document.querySelector("#statusMessage");
const qualityScoreEl = document.querySelector("#qualityScore");
const qualityChecklist = document.querySelector("#qualityChecklist");
const wordCountEl = document.querySelector("#wordCount");
const resourceCountEl = document.querySelector("#resourceCount");
const sectionCountEl = document.querySelector("#sectionCount");
const autosaveStateEl = document.querySelector("#autosaveState");
const rawToggleBtn = document.querySelector("#rawToggleBtn");
const rawPreview = document.querySelector("#rawPreview");
const includeLicenseCheck = document.querySelector("#includeLicenseCheck");
const includeContributingCheck = document.querySelector("#includeContributingCheck");
const licenseOwnerInput = document.querySelector("#licenseOwner");
const licenseYearInput = document.querySelector("#licenseYear");
const exportPackageBtn = document.querySelector("#exportPackageBtn");

if (!window.toastui || !window.toastui.Editor) {
  throw new Error("Toast UI Editor failed to load from CDN.");
}

const editor = new window.toastui.Editor({
  el: document.querySelector("#editor"),
  height: "100%",
  initialEditType: "wysiwyg",
  previewStyle: "vertical",
  usageStatistics: false,
  toolbarItems: [
    ["heading", "bold", "italic", "strike"],
    ["hr", "quote"],
    ["ul", "ol", "task"],
    ["table", "link"],
    ["code", "codeblock"]
  ]
});

const state = {
  categories: [],
  lastSavedAt: null,
  showRaw: false
};

function makeId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.floor(Math.random() * 1000000)}`;
}

function deepCopyPreset(name) {
  const selected = PRESETS[name] || PRESETS.general;
  return {
    title: selected.title,
    description: selected.description,
    categories: selected.categories.map((category) => ({
      id: makeId(),
      name: category.name,
      note: category.note || "",
      items: (category.items || []).map((item) => ({ ...item }))
    }))
  };
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function normalizeTags(raw) {
  const seen = new Set();
  return raw
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean)
    .filter((tag) => {
      const lowered = tag.toLowerCase();
      if (seen.has(lowered)) {
        return false;
      }
      seen.add(lowered);
      return true;
    });
}

function ensureSentence(value) {
  const cleaned = value.trim().replace(/\s+/g, " ");
  if (!cleaned) {
    return "Short description.";
  }
  return /[.!?]$/.test(cleaned) ? cleaned : `${cleaned}.`;
}

function slugify(heading) {
  return heading
    .toLowerCase()
    .trim()
    .replace(/[`~!@#$%^&*()+=,<>{}[\]|\\:;"'?/.]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function formatEntry(item) {
  const title = item.title.trim().replace(/\]/g, "\\]");
  const url = item.url.trim();
  const description = ensureSentence(item.description);
  const tags = normalizeTags(item.tags || "");
  let line = `- [${title}](${url}) - ${description}`;
  if (tags.length) {
    line += ` _(tags: ${tags.join(", ")})_`;
  }
  return line;
}

function isReservedSection(name) {
  return RESERVED_SECTIONS.has(name.toLowerCase().trim());
}

function updateStatus(message, level) {
  statusMessage.textContent = message;
  statusMessage.dataset.level = level || "ok";
}

function safeFileStem(value) {
  const normalized = value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return normalized || "awesome-list";
}

function buildLicenseTemplate(copyrightOwner, year) {
  return `MIT License

Copyright (c) ${year} ${copyrightOwner}

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`;
}

function buildContributingTemplate(projectTitle) {
  return `# Contributing to ${projectTitle}

Thanks for helping improve this awesome list.

## Contribution Guidelines

- Confirm the resource is relevant to the list scope.
- Add a concise explanation of why the resource is valuable.
- Prefer well-maintained and high-signal links.
- Check for duplicates before submitting.

## Pull Request Checklist

- [ ] The link works and points to the correct resource.
- [ ] The item includes a short description.
- [ ] The change is added in the correct category.
- [ ] The markdown formatting remains clean and consistent.

## How to Submit

1. Fork the repository.
2. Create a feature branch for your changes.
3. Update \`README.md\`.
4. Open a pull request explaining what you added and why it belongs here.
`;
}

function buildMarkdownFromState() {
  const title = listNameInput.value.trim() || "Awesome Topic";
  const description =
    listDescriptionInput.value.trim() ||
    "Curated resources, tools, and references for people building in this domain.";
  const lines = [];

  lines.push(`# ${title}`);
  lines.push("");
  lines.push(`> ${description}`);
  lines.push("");
  lines.push("## Contents");

  state.categories.forEach((category) => {
    lines.push(`- [${category.name}](#${slugify(category.name)})`);
  });
  lines.push("- [Contributing](#contributing)");
  lines.push("- [License](#license)");
  lines.push("");

  state.categories.forEach((category) => {
    lines.push(`## ${category.name}`);
    lines.push("");
    if (category.note && category.note.trim()) {
      lines.push(category.note.trim());
      lines.push("");
    }

    if (!category.items.length) {
      lines.push("- Add your first resource here.");
      lines.push("");
      return;
    }

    category.items.forEach((item) => {
      lines.push(formatEntry(item));
    });
    lines.push("");
  });

  lines.push("## Contributing");
  lines.push("");
  lines.push(
    "Contributions are welcome. Open an issue or pull request with context, quality notes, and why the resource belongs here."
  );
  lines.push("");
  lines.push("## License");
  lines.push("");
  lines.push("Distributed under the [MIT License](LICENSE).");

  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trimEnd() + "\n";
}

function updateContentsBlock(markdown) {
  const contentsLines = ["## Contents"];
  state.categories.forEach((category) => {
    contentsLines.push(`- [${category.name}](#${slugify(category.name)})`);
  });
  contentsLines.push("- [Contributing](#contributing)");
  contentsLines.push("- [License](#license)");
  contentsLines.push("");

  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const startIndex = lines.findIndex((line) => /^##\s+Contents\s*$/i.test(line));

  if (startIndex === -1) {
    const insertAfter = Math.min(4, lines.length);
    const top = lines.slice(0, insertAfter).join("\n").trimEnd();
    const bottom = lines.slice(insertAfter).join("\n").trimStart();
    return `${top}\n\n${contentsLines.join("\n")}\n${bottom}`.replace(/\n{3,}/g, "\n\n").trimEnd() + "\n";
  }

  let endIndex = lines.length;
  for (let i = startIndex + 1; i < lines.length; i += 1) {
    if (/^##\s+/.test(lines[i])) {
      endIndex = i;
      break;
    }
  }

  const updated = [
    ...lines.slice(0, startIndex),
    ...contentsLines,
    ...lines.slice(endIndex)
  ]
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trimEnd();

  return `${updated}\n`;
}

function ensureCategorySection(markdown, category) {
  const headingLine = `## ${category.name}`;
  const hasHeading = new RegExp(`^${escapeRegExp(headingLine)}\\s*$`, "m").test(markdown);

  if (hasHeading) {
    return markdown;
  }

  let updated = markdown.trimEnd();
  updated += `\n\n${headingLine}\n\n`;
  if (category.note && category.note.trim()) {
    updated += `${category.note.trim()}\n\n`;
  }
  return `${updated}`.replace(/\n{3,}/g, "\n\n").trimEnd() + "\n";
}

function appendEntryToSection(markdown, category, entryLine) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const headingLine = `## ${category.name}`;
  const startIndex = lines.findIndex((line) => line.trim() === headingLine);

  if (startIndex === -1) {
    return ensureCategorySection(markdown, category).trimEnd() + `\n${entryLine}\n`;
  }

  let endIndex = lines.length;
  for (let i = startIndex + 1; i < lines.length; i += 1) {
    if (/^##\s+/.test(lines[i])) {
      endIndex = i;
      break;
    }
  }

  const sectionText = lines.slice(startIndex + 1, endIndex).join("\n");
  if (sectionText.includes(entryLine)) {
    return markdown;
  }

  let insertIndex = endIndex;
  while (insertIndex > startIndex + 1 && lines[insertIndex - 1].trim() === "") {
    insertIndex -= 1;
  }
  lines.splice(insertIndex, 0, entryLine);

  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trimEnd() + "\n";
}

function removeCategorySection(markdown, categoryName) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const headingLine = `## ${categoryName}`;
  const startIndex = lines.findIndex((line) => line.trim() === headingLine);
  if (startIndex === -1) {
    return markdown;
  }

  let endIndex = lines.length;
  for (let i = startIndex + 1; i < lines.length; i += 1) {
    if (/^##\s+/.test(lines[i])) {
      endIndex = i;
      break;
    }
  }

  return [...lines.slice(0, startIndex), ...lines.slice(endIndex)]
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trimEnd() + "\n";
}

function parseMarkdownToBuilder(markdown) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const result = {
    title: "",
    description: "",
    categories: []
  };
  let currentCategory = null;

  lines.forEach((line) => {
    const titleMatch = line.match(/^#\s+(.+)/);
    if (titleMatch && !result.title) {
      result.title = titleMatch[1].trim();
      return;
    }

    const descriptionMatch = line.match(/^>\s+(.+)/);
    if (descriptionMatch && !result.description) {
      result.description = descriptionMatch[1].trim();
      return;
    }

    const headingMatch = line.match(/^##\s+(.+)/);
    if (headingMatch) {
      const heading = headingMatch[1].trim();
      if (isReservedSection(heading)) {
        currentCategory = null;
        return;
      }
      currentCategory = {
        id: makeId(),
        name: heading,
        note: "",
        items: []
      };
      result.categories.push(currentCategory);
      return;
    }

    if (!currentCategory) {
      return;
    }

    const itemMatch = line.match(/^- \[([^\]]+)\]\(([^)]+)\)\s+-\s+(.+)/);
    if (itemMatch) {
      let description = itemMatch[3].trim();
      let tags = "";
      const tagMatch = description.match(/\s+_\(tags:\s*([^)]+)\)_$/i);
      if (tagMatch) {
        tags = tagMatch[1].trim();
        description = description.slice(0, description.length - tagMatch[0].length).trim();
      }

      currentCategory.items.push({
        title: itemMatch[1].trim(),
        url: itemMatch[2].trim(),
        description,
        tags
      });
      return;
    }

    if (line.trim() && !line.startsWith("- ") && !currentCategory.items.length && !currentCategory.note) {
      currentCategory.note = line.trim();
    }
  });

  return result;
}

function runQualityAudit(markdown) {
  const headings = (markdown.match(/^##\s+.+$/gm) || []).map((heading) =>
    heading.replace(/^##\s+/, "").trim()
  );
  const categoryHeadings = headings.filter((heading) => !isReservedSection(heading));
  const linkedResources = markdown.match(/^- \[[^\]]+\]\((https?:\/\/[^\s)]+)\)/gm) || [];
  const descriptiveResources =
    markdown.match(/^- \[[^\]]+\]\((https?:\/\/[^\s)]+)\)\s+-\s+.+/gm) || [];

  const checks = [
    {
      label: "Includes a clear H1 title",
      pass: /^#\s+.+/m.test(markdown)
    },
    {
      label: "Has one-line summary after title",
      pass: /^>\s+.+/m.test(markdown)
    },
    {
      label: "Contains a Contents section",
      pass: /^##\s+Contents\s*$/im.test(markdown)
    },
    {
      label: "Has at least 3 curated categories",
      pass: categoryHeadings.length >= 3
    },
    {
      label: "Each listed resource includes a description",
      pass: linkedResources.length > 0 && descriptiveResources.length === linkedResources.length
    },
    {
      label: "Contains Contributing and License sections",
      pass: /^##\s+Contributing\s*$/im.test(markdown) && /^##\s+License\s*$/im.test(markdown)
    },
    {
      label: "Lists at least 8 resources for depth",
      pass: linkedResources.length >= 8
    }
  ];

  const passed = checks.filter((check) => check.pass).length;
  const score = Math.round((passed / checks.length) * 100);

  return { checks, score };
}

function renderQualityAudit(markdown) {
  const audit = runQualityAudit(markdown);
  qualityScoreEl.textContent = `${audit.score}%`;

  if (!audit.checks.length) {
    qualityChecklist.innerHTML = '<li class="quality-empty">No quality checks available yet.</li>';
    return;
  }

  qualityChecklist.innerHTML = audit.checks
    .map((check) => {
      const className = check.pass ? "quality-pass" : "quality-fail";
      const marker = check.pass ? "PASS" : "FIX";
      return `<li class="${className}"><strong>${marker}</strong> - ${escapeHtml(check.label)}</li>`;
    })
    .join("");
}

function renderCategoryList() {
  if (!state.categories.length) {
    categoryList.innerHTML = '<li class="category-empty">No categories yet. Add one to start structuring your list.</li>';
    entryCategorySelect.innerHTML = '<option value="">No categories available</option>';
    return;
  }

  categoryList.innerHTML = state.categories
    .map((category) => {
      return `
        <li class="category-item">
          <div class="category-head">
            <strong>${escapeHtml(category.name)}</strong>
            <span class="pill">${category.items.length} items</span>
          </div>
          <p class="category-note">${escapeHtml(category.note || "No intro text set.")}</p>
          <div class="category-actions">
            <button class="button button-small" data-action="insert" data-id="${category.id}" type="button">Insert Heading</button>
            <button class="button button-small" data-action="remove" data-id="${category.id}" type="button">Remove</button>
          </div>
        </li>
      `;
    })
    .join("");

  entryCategorySelect.innerHTML = state.categories
    .map((category) => `<option value="${category.id}">${escapeHtml(category.name)}</option>`)
    .join("");
}

function updateStats(markdown) {
  const words = markdown.trim() ? markdown.trim().split(/\s+/).length : 0;
  const resources = (markdown.match(/^- \[[^\]]+\]\((https?:\/\/[^\s)]+)\)/gm) || []).length;
  const sections = (markdown.match(/^##\s+.+$/gm) || []).length;

  wordCountEl.textContent = `Words: ${words}`;
  resourceCountEl.textContent = `Resources: ${resources}`;
  sectionCountEl.textContent = `Sections: ${sections}`;
}

function updateRawPreview(markdown) {
  if (!state.showRaw) {
    return;
  }
  rawPreview.textContent = markdown;
}

function saveSession() {
  const payload = {
    listName: listNameInput.value,
    listDescription: listDescriptionInput.value,
    selectedPreset: presetSelect.value,
    includeLicense: includeLicenseCheck.checked,
    includeContributing: includeContributingCheck.checked,
    licenseOwner: licenseOwnerInput.value,
    licenseYear: licenseYearInput.value,
    categories: state.categories,
    markdown: editor.getMarkdown()
  };
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  state.lastSavedAt = new Date();
  autosaveStateEl.textContent = `Autosave: ${state.lastSavedAt.toLocaleTimeString()}`;
}

function refreshInsights() {
  const markdown = editor.getMarkdown();
  updateStats(markdown);
  renderQualityAudit(markdown);
  updateRawPreview(markdown);
}

function debounce(fn, waitMs) {
  let timeoutId;
  return function debounced(...args) {
    window.clearTimeout(timeoutId);
    timeoutId = window.setTimeout(() => fn(...args), waitMs);
  };
}

const debouncedPersist = debounce(() => {
  saveSession();
  refreshInsights();
}, 260);

function applyPreset(name) {
  const preset = deepCopyPreset(name);
  listNameInput.value = preset.title;
  listDescriptionInput.value = preset.description;
  state.categories = preset.categories;
  renderCategoryList();
  editor.setMarkdown(buildMarkdownFromState());
  updateStatus(`Loaded "${name}" preset.`, "ok");
  saveSession();
  refreshInsights();
}

function restoreSession() {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    applyPreset("general");
    return;
  }

  try {
    const saved = JSON.parse(raw);
    listNameInput.value = saved.listName || "";
    listDescriptionInput.value = saved.listDescription || "";
    presetSelect.value = saved.selectedPreset || "general";
    includeLicenseCheck.checked = saved.includeLicense !== false;
    includeContributingCheck.checked = saved.includeContributing !== false;
    licenseOwnerInput.value = saved.licenseOwner || "";
    licenseYearInput.value = saved.licenseYear || String(new Date().getFullYear());
    state.categories = Array.isArray(saved.categories)
      ? saved.categories.map((category) => ({
          id: category.id || makeId(),
          name: category.name || "Untitled Category",
          note: category.note || "",
          items: Array.isArray(category.items) ? category.items : []
        }))
      : [];

    renderCategoryList();

    if (saved.markdown && typeof saved.markdown === "string" && saved.markdown.trim()) {
      editor.setMarkdown(saved.markdown);
    } else {
      editor.setMarkdown(buildMarkdownFromState());
    }
    updateStatus("Restored previous session.", "ok");
    refreshInsights();
  } catch (error) {
    console.error(error);
    includeLicenseCheck.checked = true;
    includeContributingCheck.checked = true;
    licenseYearInput.value = String(new Date().getFullYear());
    applyPreset("general");
    updateStatus("Session restore failed. Loaded default preset.", "warn");
  }
}

function addCategory() {
  const name = categoryNameInput.value.trim();
  const note = categoryNoteInput.value.trim();
  if (!name) {
    updateStatus("Category name is required.", "warn");
    return;
  }

  const alreadyExists = state.categories.some(
    (category) => category.name.toLowerCase() === name.toLowerCase()
  );
  if (alreadyExists) {
    updateStatus("Category already exists.", "warn");
    return;
  }

  const category = {
    id: makeId(),
    name,
    note,
    items: []
  };
  state.categories.push(category);
  renderCategoryList();

  let markdown = editor.getMarkdown();
  markdown = ensureCategorySection(markdown, category);
  markdown = updateContentsBlock(markdown);
  editor.setMarkdown(markdown);

  categoryNameInput.value = "";
  categoryNoteInput.value = "";
  updateStatus(`Added category "${name}".`, "ok");
  saveSession();
  refreshInsights();
}

function validHttpUrl(value) {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function addResource() {
  const categoryId = entryCategorySelect.value;
  const title = entryTitleInput.value.trim();
  const url = entryUrlInput.value.trim();
  const description = entryDescriptionInput.value.trim();
  const tags = entryTagsInput.value.trim();

  if (!categoryId) {
    updateStatus("Select a category before adding a resource.", "warn");
    return;
  }
  if (!title) {
    updateStatus("Resource name is required.", "warn");
    return;
  }
  if (!validHttpUrl(url)) {
    updateStatus("Resource URL must be a valid http or https link.", "warn");
    return;
  }

  const category = state.categories.find((item) => item.id === categoryId);
  if (!category) {
    updateStatus("Selected category was not found.", "warn");
    return;
  }

  const resource = {
    title,
    url,
    description: description || "Useful resource to review",
    tags
  };
  category.items.push(resource);
  renderCategoryList();

  let markdown = editor.getMarkdown();
  markdown = ensureCategorySection(markdown, category);
  markdown = appendEntryToSection(markdown, category, formatEntry(resource));
  markdown = updateContentsBlock(markdown);
  editor.setMarkdown(markdown);

  entryTitleInput.value = "";
  entryUrlInput.value = "";
  entryDescriptionInput.value = "";
  entryTagsInput.value = "";
  updateStatus(`Added "${title}" to "${category.name}".`, "ok");
  saveSession();
  refreshInsights();
}

async function copyMarkdown() {
  const markdown = editor.getMarkdown();

  try {
    if (window.navigator.clipboard && window.isSecureContext) {
      await window.navigator.clipboard.writeText(markdown);
    } else {
      const helper = document.createElement("textarea");
      helper.value = markdown;
      helper.style.position = "fixed";
      helper.style.left = "-9999px";
      document.body.appendChild(helper);
      helper.focus();
      helper.select();
      document.execCommand("copy");
      helper.remove();
    }
    updateStatus("Markdown copied to clipboard.", "ok");
  } catch (error) {
    console.error(error);
    updateStatus("Copy failed. Use Download README.md instead.", "warn");
  }
}

function downloadMarkdown() {
  const markdown = editor.getMarkdown();
  const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = "README.md";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(objectUrl);
  updateStatus("README.md downloaded.", "ok");
}

async function exportAwesomePackage() {
  if (!window.JSZip) {
    updateStatus("Package export unavailable. JSZip did not load.", "warn");
    return;
  }

  const markdown = editor.getMarkdown();
  const title = listNameInput.value.trim() || "Awesome Topic";
  const fileStem = safeFileStem(title);
  const zip = new window.JSZip();
  const includedFiles = ["README.md"];

  zip.file("README.md", markdown.endsWith("\n") ? markdown : `${markdown}\n`);

  if (includeLicenseCheck.checked) {
    const owner = licenseOwnerInput.value.trim() || "Your Name";
    const year = licenseYearInput.value.trim() || String(new Date().getFullYear());
    zip.file("LICENSE", buildLicenseTemplate(owner, year));
    includedFiles.push("LICENSE");
  }

  if (includeContributingCheck.checked) {
    zip.file("CONTRIBUTING.md", buildContributingTemplate(title));
    includedFiles.push("CONTRIBUTING.md");
  }

  try {
    const blob = await zip.generateAsync({ type: "blob" });
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = `${fileStem}-awesome-package.zip`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(objectUrl);
    updateStatus(`Package exported (${includedFiles.join(", ")}).`, "ok");
  } catch (error) {
    console.error(error);
    updateStatus("Package export failed. Try downloading README.md directly.", "warn");
  }
}

function importMarkdownFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    const markdown = String(reader.result || "");
    editor.setMarkdown(markdown);

    const parsed = parseMarkdownToBuilder(markdown);
    if (parsed.title) {
      listNameInput.value = parsed.title;
    }
    if (parsed.description) {
      listDescriptionInput.value = parsed.description;
    }
    if (parsed.categories.length) {
      state.categories = parsed.categories;
      renderCategoryList();
    }

    updateStatus(`Imported "${file.name}".`, "ok");
    saveSession();
    refreshInsights();
  };
  reader.onerror = () => {
    updateStatus("Import failed. The markdown file could not be read.", "warn");
  };
  reader.readAsText(file);
}

function syncBuilderFromMarkdown() {
  const parsed = parseMarkdownToBuilder(editor.getMarkdown());
  if (parsed.title) {
    listNameInput.value = parsed.title;
  }
  if (parsed.description) {
    listDescriptionInput.value = parsed.description;
  }
  state.categories = parsed.categories;
  renderCategoryList();
  saveSession();
  refreshInsights();
  updateStatus("Builder synced from current markdown.", "ok");
}

function handleCategoryListClick(event) {
  const actionButton = event.target.closest("button[data-action]");
  if (!actionButton) {
    return;
  }

  const action = actionButton.dataset.action;
  const id = actionButton.dataset.id;
  const category = state.categories.find((item) => item.id === id);

  if (!category) {
    updateStatus("Category action failed. Item not found.", "warn");
    return;
  }

  if (action === "insert") {
    let markdown = ensureCategorySection(editor.getMarkdown(), category);
    markdown = updateContentsBlock(markdown);
    editor.setMarkdown(markdown);
    updateStatus(`Inserted heading for "${category.name}".`, "ok");
    saveSession();
    refreshInsights();
    return;
  }

  if (action === "remove") {
    state.categories = state.categories.filter((item) => item.id !== id);
    renderCategoryList();
    let markdown = removeCategorySection(editor.getMarkdown(), category.name);
    markdown = updateContentsBlock(markdown);
    editor.setMarkdown(markdown);
    updateStatus(`Removed "${category.name}" from builder list.`, "warn");
    saveSession();
    refreshInsights();
  }
}

newTemplateBtn.addEventListener("click", () => {
  applyPreset(presetSelect.value);
});

applyPresetBtn.addEventListener("click", () => {
  applyPreset(presetSelect.value);
});

rebuildBtn.addEventListener("click", () => {
  editor.setMarkdown(buildMarkdownFromState());
  updateStatus("Markdown rebuilt from builder data.", "ok");
  saveSession();
  refreshInsights();
});

addCategoryBtn.addEventListener("click", addCategory);
addEntryBtn.addEventListener("click", addResource);
categoryList.addEventListener("click", handleCategoryListClick);
downloadBtn.addEventListener("click", downloadMarkdown);
copyBtn.addEventListener("click", () => {
  copyMarkdown();
});
exportPackageBtn.addEventListener("click", () => {
  exportAwesomePackage();
});

syncBtn.addEventListener("click", syncBuilderFromMarkdown);

importBtn.addEventListener("click", () => {
  importFileInput.click();
});

importFileInput.addEventListener("change", (event) => {
  const file = event.target.files && event.target.files[0];
  if (!file) {
    return;
  }
  importMarkdownFile(file);
  importFileInput.value = "";
});

rawToggleBtn.addEventListener("click", () => {
  state.showRaw = !state.showRaw;
  rawPreview.classList.toggle("hidden", !state.showRaw);
  rawToggleBtn.textContent = state.showRaw ? "Hide Raw Markdown" : "Show Raw Markdown";
  updateRawPreview(editor.getMarkdown());
});

editor.on("change", () => {
  debouncedPersist();
});

listNameInput.addEventListener("input", debouncedPersist);
listDescriptionInput.addEventListener("input", debouncedPersist);
presetSelect.addEventListener("change", debouncedPersist);
licenseOwnerInput.addEventListener("input", debouncedPersist);
licenseYearInput.addEventListener("input", debouncedPersist);
includeLicenseCheck.addEventListener("change", debouncedPersist);
includeContributingCheck.addEventListener("change", debouncedPersist);

if (!licenseYearInput.value.trim()) {
  licenseYearInput.value = String(new Date().getFullYear());
}
if (!includeLicenseCheck.checked) {
  includeLicenseCheck.checked = true;
}
if (!includeContributingCheck.checked) {
  includeContributingCheck.checked = true;
}

restoreSession();
