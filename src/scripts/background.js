browser.contextMenus.create({
    id: "show-selected-text",
    title: "Show Selected Text",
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
        const inputText = document.getElementById("inputText")?.value || "No input";

        browser.windows.create({
            url: browser.runtime.getURL("src/views/prompt.html?inputText=" + encodeURIComponent(inputText)),
            type: "popup",
            width: 500,
            height: 600
        });

        console.log("Prompting with text:", inputText);
        // Here you can add the logic to handle the prompt with the inputText
    }
    else if (message.type === "translate-msg") {
        const inputText = document.getElementById("inputText")?.value || "No input";

        browser.windows.create({
            url: browser.runtime.getURL("src/views/translate.html?inputText=" + encodeURIComponent(inputText)),
            type: "popup",
            width: 500,
            height: 600
        });

        console.log("Translating with text:", inputText);
        // // Here you can add the logic to handle the translation with the inputText
    }
});

