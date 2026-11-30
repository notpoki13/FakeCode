
const editor = document.getElementById("editor");
const terminal = document.getElementById("terminalOutput");
const lineCount = document.getElementById("lineCount");

let keystrokes = 0;
let generatedBlocks = 0;

const codeLines = [
    "// CodeFlow Development Environment",
    "// Initializing source generation engine...",
    "",
    'const Runtime = new Engine({ mode: "development" });',
    ""
];

const templates = [
    id => [
        `async function initializeModule_${id}() {`,
        `    const resources = await ResourceManager.loadAll();`,
        `    const module = new ModuleController(resources);`,
        `    module.initialize();`,
        `    return module;`,
        `}`,
        ""
    ],

    id => [
        `class SystemController_${id} {`,
        `    constructor(config) {`,
        `        this.config = config;`,
        `        this.status = "initialized";`,
        `    }`,
        `    async execute() {`,
        `        await this.loadDependencies();`,
        `        return this.startRuntime();`,
        `    }`,
        `}`,
        ""
    ],

    id => [
        `const moduleConfig_${id} = {`,
        `    enabled: true,`,
        `    debug: false,`,
        `    optimization: true,`,
        `    environment: "production"`,
        `};`,
        "",
        `Engine.register(moduleConfig_${id});`,
        ""
    ],

    id => [
        `function processData_${id}(input) {`,
        `    if (!input) return null;`,
        `    const result = DataProcessor.transform(input);`,
        `    return result;`,
        `}`,
        ""
    ],

    id => [
        `const renderer_${id} = new Renderer({`,
        `    antialiasing: true,`,
        `    hardwareAcceleration: true,`,
        `    frameRate: 60`,
        `});`,
        "",
        `renderer_${id}.initialize();`,
        ""
    ],

    id => [
        `async function loadAssets_${id}() {`,
        `    const assets = await AssetManager.load();`,
        `    await AssetManager.validate(assets);`,
        `    return assets;`,
        `}`,
        ""
    ],

    id => [
        `const pipeline_${id} = new BuildPipeline();`,
        `pipeline_${id}.configure({`,
        `    minify: true,`,
        `    sourceMaps: false,`,
        `    target: "production"`,
        `});`,
        `pipeline_${id}.prepare();`,
        ""
    ]
];

function escapeHTML(text) {
    return text.replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function highlight(code) {
    let html = escapeHTML(code);

    html = html.replace(
        /(\/\/.*)/g,
        '<span class="comment">$1</span>'
    );

    html = html.replace(
        /(&quot;.*?&quot;)/g,
        '<span class="string">$1</span>'
    );

    html = html.replace(
        /\b(const|let|var|function|return|async|await|class|new|if|else|throw|import|from|export|default|this)\b/g,
        '<span class="keyword">$1</span>'
    );

    html = html.replace(
        /\b(true|false|null|undefined)\b/g,
        '<span class="number">$1</span>'
    );

    html = html.replace(
        /\b(console|Math|Object|Promise)\b/g,
        '<span class="function">$1</span>'
    );

    return html;
}

function renderCode() {
    editor.innerHTML = "";

    codeLines.forEach((code, index) => {
        const row = document.createElement("div");
        row.className = "code-line";

        const number = document.createElement("span");
        number.className = "line-number";
        number.textContent = index + 1;

        const content = document.createElement("span");
        content.className = "line-content";
        content.innerHTML = highlight(code);

        row.appendChild(number);
        row.appendChild(content);
        editor.appendChild(row);
    });

    lineCount.textContent = `Ln ${codeLines.length}`;

    editor.scrollTop = editor.scrollHeight;
}

function log(message, success = false) {
    const entry = document.createElement("div");

    if (success) {
        entry.className = "success";
    }

    entry.textContent = `[${new Date().toLocaleTimeString()}] ${message}`;

    terminal.appendChild(entry);

    while (terminal.children.length > 35) {
        terminal.removeChild(terminal.firstChild);
    }

    terminal.scrollTop = terminal.scrollHeight;
}

function generateBlock() {
    generatedBlocks++;

    const id = generatedBlocks.toString().padStart(3, "0");

    const template = templates[
        (generatedBlocks - 1) % templates.length
    ];

    const newLines = template(id);

    codeLines.push(...newLines);

    renderCode();

    log(`Generating module ${id}...`, true);
    log("Source structure updated.");
}

function handleActivity() {
    keystrokes++;

    // Generate new source code every two keystrokes.
    if (keystrokes % 2 === 0) {
        generateBlock();
    }

    if (keystrokes % 10 === 0) {
        log("Analyzing development context...");
        log("Runtime environment synchronized.", true);
    }
}

// DESKTOP KEYBOARD

editor.addEventListener("keydown", event => {
    if (
        event.ctrlKey ||
        event.metaKey ||
        event.altKey
    ) {
        event.preventDefault();
        return;
    }

    if (event.key === "Tab") {
        event.preventDefault();
        handleActivity();
        return;
    }

    if (
        event.key.length === 1 ||
        event.key === "Enter" ||
        event.key === "Backspace"
    ) {
        event.preventDefault();
        handleActivity();
    }
});

// MOBILE KEYBOARD

editor.addEventListener("beforeinput", event => {
    event.preventDefault();

    if (
        event.inputType === "insertText" ||
        event.inputType === "insertLineBreak" ||
        event.inputType === "deleteContentBackward"
    ) {
        handleActivity();
    }
});

// PASTE SUPPORT

editor.addEventListener("paste", event => {
    event.preventDefault();

    const text = event.clipboardData.getData("text");

    for (let i = 0; i < Math.min(text.length, 100); i++) {
        handleActivity();
    }
});

// KEEP EDITOR READY

editor.addEventListener("click", () => {
    editor.focus();
});

// INITIALIZE

renderCode();

log("Source generator initialized.", true);
log("JavaScript environment loaded.", true);
log("Waiting for developer activity...");

