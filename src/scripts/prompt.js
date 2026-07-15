// User prompt
const params = new URLSearchParams(window.location.search);
const inputText = params.get("inputText") || "";

const output = document.getElementById("prompt-output");

const SETTINGS_KEYS = ["systemPrompt", "useDefaultLlmProvider", "llmProvider", "apikey"];

browser.storage.local.get(["selectedText", ...SETTINGS_KEYS]).then((result) => {
    const selectedText = result.selectedText || "";
    output.textContent = "Prompting...";

    promptUserInput(inputText, selectedText, result).then((htmlStr) => {
        output.innerHTML = htmlStr ?? "";
    });
});

function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
}

async function promptUserInput(inputText, selectedText, settings) {
    if (settings.useDefaultLlmProvider || !settings.apikey) {
        return '<p class="error">No LLM provider configured. Open Settings, uncheck "Use Default LLM Provider", pick a provider, and add an API key.</p>';
    }

    const userMessage = [selectedText, inputText].filter(Boolean).join("\n\n");
    if (!userMessage) {
        return '<p class="error">Nothing to prompt with — type something or select text on the page first.</p>';
    }

    try {
        const responseText = await callLlm({
            provider: settings.llmProvider,
            apikey: settings.apikey,
            systemPrompt: settings.systemPrompt,
            userMessage
        });

        return `<p>${escapeHtml(responseText).replace(/\n/g, "<br>")}</p>`;
    } catch (err) {
        return `<p class="error">Error: ${escapeHtml(err.message)}</p>`;
    }
}
