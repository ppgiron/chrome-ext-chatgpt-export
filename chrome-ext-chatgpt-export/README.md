# ChatGPT Exporter Chrome Extension

A lightweight Chrome extension that exports your ChatGPT conversations to Markdown files.

## Features

* Exports entire ChatGPT conversation to a Markdown file
* Robust DOM parsing with retry logic and multiple selector fallbacks
* Preserves Markdown syntax (code blocks, lists, inline formatting)
* Simple popup UI with status feedback

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/ppgiron/chrome-ext-chatgpt-export.git
   ```
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable **Developer mode** (toggle in the top-right)
4. Click **Load unpacked** and select the project directory
5. The **Export ChatGPT** icon should appear in your toolbar

## Usage

1. Go to [https://chat.openai.com](https://chat.openai.com) and open your conversation
2. Click the **Export ChatGPT** extension icon
3. A Markdown file named `chatgpt-export-YYYY-MM-DD.md` will download
4. Check the popup status for success or error messages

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

* **Editing Code**: Use Cursor AI in your IDE to regenerate or refine code prompts
* **Testing**: Reload the extension on `chrome://extensions/` after changes and test on ChatGPT
* **Linting**: Optionally integrate ESLint or other JS linters for code quality

## Future Improvements

* Export JSON format alongside Markdown
* Keyboard shortcut (e.g., Ctrl+Shift+E)
* Selective export via message checkboxes
* Auto-upload exports to Claude via its API

## Contributing

1. Fork the repository
2. Create a new branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -am 'Add new feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details. 