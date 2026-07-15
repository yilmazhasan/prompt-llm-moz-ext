browser.contextMenus.create({
    id: "prompt-llm",
    title: "Prompt LLM",
    contexts: ["selection"]
});

browser.contextMenus.onClicked.addListener((info) => {
    console.log("Selected:", info.selectionText);
    
    if (info.menuItemId === "show-selected-text") {
        browser.storage.local.set({
            selectedText: info.selectionText
        });

        browser.browserAction.openPopup();
    }
});

browser.runtime.onMessage.addListener(async (message) => {
    if (message.type === "open-settings-msg") {
        browser.windows.create({
            url: browser.runtime.getURL("src/views/settings.html"),
            type: "popup",
            width: 500,
            height: 600
        });
    }
    else if (message.type === "prompt-msg") {
        const promptText = message.promptText || "No input";

        browser.windows.create({
            url: browser.runtime.getURL("src/views/prompt.html?promptText=" + encodeURIComponent(promptText)),
            type: "popup",
            width: 500,
            height: 600
        });
    }
    else if (message.type === "translate-msg") {
        const promptText = message.promptText || "No input";

        browser.windows.create({
            url: browser.runtime.getURL("src/views/translate.html?promptText=" + encodeURIComponent(promptText)),
            type: "popup",
            width: 500,
            height: 600
        });
    }
});

