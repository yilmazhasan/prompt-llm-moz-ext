browser.storage.local.get("selectedText").then((result) => {
  document.getElementById("text").textContent =
    result.selectedText || "No text selected.";
});

document.getElementById("open-settings-btn").addEventListener("click", () => {
  browser.runtime.sendMessage({
    type: "open-settings-msg",
  });
});

document.getElementById("prompt-btn").addEventListener("click", () => {
  browser.runtime.sendMessage({
    type: "prompt-msg",
    inputText: document.getElementById("inputText").value,
  });
});

document.getElementById("translate-btn").addEventListener("click", () => {
  browser.runtime.sendMessage({
    type: "translate-msg",
    inputText: document.getElementById("inputText").value,
  });
});
