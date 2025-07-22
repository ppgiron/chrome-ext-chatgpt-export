// Placeholder for content script 

/**
 * Attempts to wait for the ChatGPT conversation DOM to settle, then exports the conversation.
 * Retries up to 3 times if the main conversation container is not found.
 */
function exportConversation(retry = 0) {
  const MAX_RETRIES = 3;
  const RETRY_DELAY = 500; // ms

  // Example selector for ChatGPT conversation container (may need adjustment)
  const conversationSelector = '[data-testid="conversation-turn"]';
  const conversationNodes = document.querySelectorAll(conversationSelector);

  if (conversationNodes.length === 0 && retry < MAX_RETRIES) {
    setTimeout(() => exportConversation(retry + 1), RETRY_DELAY);
    return;
  }

  if (conversationNodes.length === 0) {
    alert('Could not find ChatGPT conversation.');
    return;
  }

  // Example: Collect all text content from conversation turns
  const conversation = Array.from(conversationNodes)
    .map(node => node.innerText.trim())
    .join('\n\n');

  // For demonstration, copy to clipboard (could trigger download, etc.)
  navigator.clipboard.writeText(conversation)
    .then(() => alert('Conversation copied to clipboard!'))
    .catch(() => alert('Failed to copy conversation.'));
}

// Listen for messages from the extension (e.g., popup or action button)
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message && message.action === 'export_chatgpt') {
    exportConversation();
    sendResponse({ status: 'started' });
  }
}); 