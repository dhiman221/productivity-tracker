let activeTab = null;
let startTime = null;

chrome.tabs.onActivated.addListener(async (activeInfo) => {
    if (activeTab) {
        const timeSpent = Date.now() - startTime;
        logTime(activeTab, timeSpent);
    }

    const tab = await chrome.tabs.get(activeInfo.tabId);
    activeTab = new URL(tab.url).hostname;
    startTime = Date.now();
});

function logTime(site, duration) {
    fetch("http://localhost:5000/api/logs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ site, duration })
    });

    chrome.storage.local.get("logs", (data) => {
        const logs = data.logs || {};
        logs[site] = (logs[site] || 0) + duration;
        chrome.storage.local.set({ logs });
    });
}
