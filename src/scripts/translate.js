const params = new URLSearchParams(window.location.search);
const inputText = params.get("inputText");

translateUserInput(inputText).then((htmlStr) => {

    document.getElementById("translate-output").innerHTML = htmlStr ?? "";

});

async function translateUserInput(inputText) {
    return "<h1>To be translated Input</h1><p>Input Text: " + inputText + "</p>";
}