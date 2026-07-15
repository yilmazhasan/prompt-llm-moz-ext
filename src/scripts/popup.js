async function syncSelectedText() {
  const output = document.getElementById("selectedText");

  let liveText;
  try {
    const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
    const results = await browser.tabs.executeScript(tab.id, {
      code: "window.getSelection().toString()",
    });
    liveText = (results?.[0] || "").trim();
  } catch (err) {
    // Can't inject into this tab (privileged page, PDF viewer, etc.) — fall back
    // to whatever's already stored (e.g. from a context-menu click).
    liveText = undefined;
  }

  if (liveText === undefined) {
    const stored = await browser.storage.local.get("selectedText");
    output.textContent = stored.selectedText || "No text selected.";
    return;
  }

  if (liveText) {
    await browser.storage.local.set({ selectedText: liveText });
  } else {
    await browser.storage.local.remove("selectedText");
  }
  output.textContent = liveText || "No text selected.";
}

syncSelectedText();

document.getElementById("open-settings-btn").addEventListener("click", () => {
  browser.runtime.sendMessage({
    type: "open-settings-msg",
  });
});

document.getElementById("prompt-btn").addEventListener("click", () => {
  browser.runtime.sendMessage({
    type: "prompt-msg",
    promptText: document.getElementById("promptText").value,
  });
});

document.getElementById("translate-btn").addEventListener("click", () => {
  browser.runtime.sendMessage({
    type: "translate-msg",
    promptText: document.getElementById("promptText").value,
  });
});
