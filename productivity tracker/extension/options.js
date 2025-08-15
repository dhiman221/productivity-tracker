document.getElementById('save-settings').addEventListener('click', () => {
    const blockedSites = document.getElementById('blocked-sites').value.split('\n').map(site => site.trim());
    chrome.storage.local.set({ blockedSites });
});
