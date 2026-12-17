chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === "complete" && tab.url) {
    try {
      const url = new URL(tab.url);

      // Matches google.com, subdomains (e.g., mail.google.com), and regional Google domains (e.g., google.co.in)
      if (url.hostname === "google.com" || url.hostname.endsWith(".google.com") || url.hostname.includes(".google.")) {
        chrome.notifications.create({
          type: "basic",
          iconUrl: "icon128.png",
          title: "Google Page Visited",
          message: `You opened: ${tab.title || url.hostname}`,
          priority: 1
        });
      }
    } catch (e) {
      // Ignore internal browser URLs like chrome://
    }
  }
});
