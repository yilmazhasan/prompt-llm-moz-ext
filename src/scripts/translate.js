const params = new URLSearchParams(window.location.search);
const inputText = params.get("inputText") || "";

const output = document.getElementById("translate-output");

const LANGUAGE_NAMES = {
    en: "English",
    es: "Spanish",
    fr: "French",
    de: "German",
    ku: "Kurdish",
    ja: "Japanese",
    zh: "Chinese",
    ru: "Russian"
};

const SETTINGS_KEYS = ["useDefaultLlmProvider", "llmProvider", "apikey", "targetLanguage"];

browser.storage.local.get(SETTINGS_KEYS).then((settings) => {
    output.textContent = "Translating…";

    translateUserInput(inputText, settings).then((text) => {
        output.textContent = text ?? "";
    });
});

async function translateUserInput(inputText, settings) {
    if (settings.useDefaultLlmProvider || !settings.apikey) {
        return 'No LLM provider configured. Open Settings, uncheck "Use Default LLM Provider", pick a provider, and add an API key.';
    }

    if (!inputText) {
        return "Nothing to translate — type something first.";
    }

    const targetLanguage = LANGUAGE_NAMES[settings.targetLanguage] || settings.targetLanguage || "English";
    const systemPrompt = `Translate the user's text to ${targetLanguage}. Respond only with the translation, no explanations.`;

    try {
        return await callLlm({
            provider: settings.llmProvider,
            apikey: settings.apikey,
            systemPrompt,
            userMessage: inputText
        });
    } catch (err) {
        return `Error: ${err.message}`;
    }
}
