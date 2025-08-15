chrome.storage.local.get("logs", (data) => {
    const logs = data.logs || {};
    const reportDiv = document.getElementById("report");
    for (let site in logs) {
        const seconds = Math.floor(logs[site] / 1000);
        reportDiv.innerHTML += `<p>${site}: ${seconds}s</p>`;
    }
});
