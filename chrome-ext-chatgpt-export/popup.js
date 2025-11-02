// Popup script for ChatGPT & Claude Exporter

document.addEventListener('DOMContentLoaded', () => {
  const exportBtn = document.getElementById('export-btn');
  const statusEl = document.getElementById('status');

  if (!exportBtn || !statusEl) return;

  exportBtn.addEventListener('click', () => {
    statusEl.textContent = 'Exporting...';
    // Query for the active tab in the current window
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (!tabs || !tabs[0]) {
        statusEl.textContent = 'Export failed';
        return;
      }
      chrome.tabs.sendMessage(
        tabs[0].id,
        { action: 'export_conversation' },
        (response) => {
          if (chrome.runtime.lastError || !response) {
            statusEl.textContent = 'Export failed';
          } else {
            statusEl.textContent = 'Export started';
          }
        }
      );
    });
  });
}); 