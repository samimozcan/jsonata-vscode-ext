# vscode-jsonata

JSONata language support for Visual Studio Code with real-time syntax error detection.

## Features
- ✅ Syntax highlighting for JSONata expressions
- ✅ **Real-time error detection** - Highlights syntax errors as you type
- ✅ Error position indicators with detailed messages
- ✅ Works with the same JSONata parser used in your code
- ✅ Light color theme ("JSONata Light")

## Installation

### From Source
1. Clone this repository
2. Run `npm install`
3. Run `npm run compile`
4. Press F5 to run the Extension Development Host
5. Open or create a `.jsonata` file

### From VSIX
1. Run `vsce package` to create a `.vsix` file
2. Install with `code --install-extension vscode-jsonata-0.0.1.vsix`

## How It Works

The extension uses the official `jsonata` npm package to parse your expressions in real-time. Any syntax errors that would occur when calling `jsonata(template).evaluate()` will be highlighted in the editor with:
- Red squiggly underlines at the error position
- Hover tooltips showing the error message
- Error token information when available

## Example

Open a `.jsonata` file and try these examples:

**Valid expression:**
```jsonata
Account.Order.Product.(Price * Quantity)
```

**Invalid expression (missing closing parenthesis):**
```jsonata
$sum(Account.Order.Product.(Price * Quantity)
```
This will show an error indicator at the exact position of the syntax error.

## Development

### Build
```bash
npm run compile
```

### Watch mode
```bash
npm run watch
```

## Notes
- The extension activates automatically when you open a `.jsonata` file
- Errors are detected using the same JSONata parser you use in your application code
- Error detection works for both open files and newly created files

