// User prompt
const params = new URLSearchParams(window.location.search);
const inputText = params.get("inputText");

// Selected text
const selectedTextResult = browser.storage.local.get("selectedText").then((result) => {
    const selectedText = result?.selectedText || "";

    promptUserInput(inputText, selectedText).then((htmlStr) => {
        document.getElementById("prompt-output").innerHTML = htmlStr ?? "";
    });
});

async function promptUserInput(inputText, selectedText) {
    return "<h1>To be prompted Input</h1><p>Input Text: " + inputText + "</p><p>Selected Text: " + selectedText + "</p>";
}
