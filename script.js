
const input = document.getElementById("userInput");
const output = document.getElementById("codeOutput");
const terminal = document.getElementById("terminalOutput");
const generateBtn = document.getElementById("generateBtn");
const fullscreenBtn = document.getElementById("fullscreenBtn");

let lineCount = 0;

function log(message) {
    const p = document.createElement("p");
    p.textContent = `[${new Date().toLocaleTimeString()}] ${message}`;
    terminal.appendChild(p);
    terminal.scrollTop = terminal.scrollHeight;
}

function escapeHTML(text) {
    return text.replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function makeCode(text) {
    const safe = escapeHTML(text);
    const id = Math.random().toString(36).slice(2, 9);

    const templates = [
`// Generated development module
const ${"Module_" + id} = {
    name: "${safe}",
    version: "1.0.0",
    status: "initialized",

    async initialize() {
        console.log("Initializing ${safe}");
        await this.loadResources();
        return this.execute();
    },

    async loadResources() {
        return ResourceManager.load("${id}");
    },

    execute() {
        return Engine.process(this);
    }
};

${"Module_" + id}.initialize();`,

`import { Engine, Renderer } from "@core/runtime";
import { ResourceManager } from "@core/assets";

class ${"System_" + id} {
    constructor() {
        this.config = {
            identifier: "${safe}",
            enabled: true,
            debug: false
        };
    }

    async start() {
        const resources = await ResourceManager.loadAll();
        Engine.initialize(resources);
        Renderer.render(this.config);
    }

    update(deltaTime) {
        Engine.update(deltaTime);
    }
}

export default ${"System_" + id};`,

`const CONFIG = Object.freeze({
    project: "${safe}",
    build: "${id}",
    environment: "production",
    features: {
        rendering: true,
        optimization: true,
        debugging: false
    }
});

function initializeSystem(config = CONFIG) {
    if (!config) {
        throw new Error("Invalid configuration");
    }

    const runtime = new Runtime(config);
    runtime.initialize();
    return runtime;
}

initializeSystem();`
    ];

    return templates[Math.floor(Math.random() * templates.length)];
}

function highlight(code) {
    const escaped = escapeHTML(code);

    return escaped
        .replace(/(\/\/.*)/g, '<span style="color:#718096">$1</span>')
        .replace(/(&quot;.*?&quot;)/g, '<span style="color:#c3e88d">$1</span>')
        .replace(/\b(const|let|var|function|return|async|await|class|new|import|from|export|default|if|throw)\b/g,
            '<span style="color:#c792ea">$1</span>')
        .replace(/\b(true|false|null|undefined)\b/g,
            '<span style="color:#ff9e64">$1</span>')
        .replace(/\b(console|Math|Object|Promise)\b/g,
            '<span style="color:#82aaff">$1</span>');
}

function generateCode() {
    const text = input.value.trim();

    if (!text) {
        log("Waiting for valid input...");
        return;
    }

    const code = makeCode(text);

    output.innerHTML = "";

    const lines = code.split("\n");

    lines.forEach((line, index) => {
        const row = document.createElement("div");
        row.style.display = "flex";
        row.style.gap = "20px";

        const number = document.createElement("span");
        number.style.color = "#536174";
        number.style.minWidth = "25px";
        number.style.textAlign = "right";
        number.textContent = index + 1;

        const content = document.createElement("span");
        content.innerHTML = highlight(line);

        row.appendChild(number);
        row.appendChild(content);
        output.appendChild(row);
    });

    lineCount = lines.length;

    log("Input received successfully.");
    log("Generating source structure...");
    log("Building development module...");
    log(`${lineCount} lines generated.`);
    log("Compilation simulation completed.");

    input.value = "";
}

generateBtn.addEventListener("click", generateCode);

input.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        generateCode();
    }
});

fullscreenBtn.addEventListener("click", () => {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
    } else {
        document.exitFullscreen();
    }
});

log("CodeFlow engine loaded.");
log("Source transformation module ready.");
