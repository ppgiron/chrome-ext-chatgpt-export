# ChatGPT & Claude Exporter Chrome Extension

A lightweight Chrome extension that exports your ChatGPT and Claude conversations to your clipboard.

## Features

* Exports entire conversations from both ChatGPT and Claude
* Automatic platform detection (ChatGPT or Claude)
* Robust DOM parsing with retry logic and multiple selector fallbacks
* Copies conversation text to clipboard for easy pasting
* Simple popup UI with status feedback
* Works seamlessly on both platforms

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/ppgiron/chrome-ext-chatgpt-export.git
   ```
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable **Developer mode** (toggle in the top-right)
4. Click **Load unpacked** and select the `chrome-ext-chatgpt-export` directory
5. The **Export Conversation** icon should appear in your toolbar

## Usage

### For ChatGPT:
1. Go to [https://chat.openai.com](https://chat.openai.com) and open your conversation
2. Click the **Export Conversation** extension icon
3. The conversation will be copied to your clipboard
4. Paste it anywhere you need (text editor, document, etc.)

### For Claude:
1. Go to [https://claude.ai](https://claude.ai) and open your conversation
2. Click the **Export Conversation** extension icon
3. The conversation will be copied to your clipboard
4. Paste it anywhere you need (text editor, document, etc.)

## Project Structure

```
chrome-ext-chatgpt-export/
├── manifest.json       # Extension metadata
├── content.js          # Scrapes ChatGPT DOM and exports Markdown
├── popup.html          # UI for export button and status
├── popup.js            # Messaging bridge between popup and content script
├── icons/
│   └── icon128.png     # Extension icon
└── README.md           # This file
```

## Development

* **Editing Code**: Use your preferred IDE to modify the extension
* **Testing**: Reload the extension on `chrome://extensions/` after changes and test on both ChatGPT and Claude
* **Linting**: Optionally integrate ESLint or other JS linters for code quality

## How It Works

The extension uses platform detection to determine whether you're on ChatGPT or Claude, then uses platform-specific DOM selectors to extract conversation content:

- **ChatGPT**: Uses `[data-testid="conversation-turn"]` selector
- **Claude**: Uses multiple fallback selectors to capture message content

The extracted conversation is copied to your clipboard for easy pasting wherever you need it.

## Future Improvements

* Download as Markdown or JSON file option
* Keyboard shortcut (e.g., Ctrl+Shift+E)
* Selective export via message checkboxes
* Better formatting preservation for code blocks and special formatting
* Support for other AI chat platforms

## Contributing

1. Fork the repository
2. Create a new branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -am 'Add new feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details. 