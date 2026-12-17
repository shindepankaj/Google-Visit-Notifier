chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === "complete" && tab.url) {
    try {
      const url = new URL(tab.url);

      // Matches google.com, https://google.com, https://google.com, google.co.in, etc.
      if (url.hostname === "google.com" || url.hostname.endsWith(".google.com") || url.hostname.includes(".google.")) {
        chrome.notifications.create({
          type: "basic",
          iconUrl: "icon.png",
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
