// Content script for ChatGPT & Claude Exporter

/**
 * Detects which AI platform we're currently on
 * @returns {'chatgpt'|'claude'|null}
 */
function detectPlatform() {
  const host = window.location.host;
  if (host.includes('openai.com')) return 'chatgpt';
  if (host.includes('claude.ai')) return 'claude';
  return null;
}

/**
 * Platform-specific selectors for conversation elements
 */
const PLATFORM_SELECTORS = {
  chatgpt: {
    // ChatGPT uses data-testid for conversation turns
    turns: '[data-testid="conversation-turn"]',
    name: 'ChatGPT'
  },
  claude: {
    // Claude uses different selectors - targeting message containers
    // These selectors target the actual message content divs
    turns: '[data-test-render-count], .font-claude-message, div[class*="font-user-message"]',
    // Alternative fallback selectors for Claude
    fallback: 'div.font-claude-message, div.font-user-message, div[data-test-render-count]',
    name: 'Claude'
  }
};

/**
 * Attempts to wait for the conversation DOM to settle, then exports the conversation.
 * Retries up to 3 times if the main conversation container is not found.
 * Supports both ChatGPT and Claude platforms.
 */
function exportConversation(retry = 0) {
  const MAX_RETRIES = 3;
  const RETRY_DELAY = 500; // ms

  const platform = detectPlatform();
  if (!platform) {
    alert('Unsupported platform. This extension works on ChatGPT and Claude.');
    return;
  }

  const selectors = PLATFORM_SELECTORS[platform];
  let conversationNodes = document.querySelectorAll(selectors.turns);

  // For Claude, try fallback selector if primary doesn't work
  if (platform === 'claude' && conversationNodes.length === 0) {
    conversationNodes = document.querySelectorAll(selectors.fallback);
  }

  // If still no nodes found and retries remaining, try again
  if (conversationNodes.length === 0 && retry < MAX_RETRIES) {
    setTimeout(() => exportConversation(retry + 1), RETRY_DELAY);
    return;
  }

  if (conversationNodes.length === 0) {
    alert(`Could not find ${selectors.name} conversation. Make sure you're on a conversation page.`);
    return;
  }

  // Collect all text content from conversation turns
  const conversation = Array.from(conversationNodes)
    .map(node => node.innerText.trim())
    .filter(text => text.length > 0) // Filter out empty nodes
    .join('\n\n');

  if (!conversation) {
    alert('No conversation content found to export.');
    return;
  }

  // Copy to clipboard
  navigator.clipboard.writeText(conversation)
    .then(() => alert(`${selectors.name} conversation copied to clipboard!`))
    .catch(() => alert('Failed to copy conversation. Please try again.'));
}

// Listen for messages from the extension (e.g., popup or action button)
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message && message.action === 'export_conversation') {
    exportConversation();
    sendResponse({ status: 'started' });
  }
  return true; // Keep the message channel open for async response
}); 