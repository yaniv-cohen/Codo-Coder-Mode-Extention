# 🚀 codo_code_maxxing

A small Chrome extension that gives the code editor on **CODO** task pages the whole screen. 🖥️

Click one button and the top bar, sidebar and bottom bar disappear, the task panel fills the window, and the code editor gets more room. Click again and everything goes back to normal. 🔄

> ⚠️ Unofficial. This project is not affiliated with or endorsed by CODO. It only changes how the page looks in your own browser.

## ✨ Features

### 📸 After
<img width="1918" height="1041" alt="codo_code_maxxing in maximize mode" src="https://github.com/user-attachments/assets/67287cf1-6474-419e-a680-ad1972502e85" />

### 📐 Maximize mode (toggle with the button or **Alt+M**)
- 🙈 Hides the top navigation bar, the sidebar and the bottom topics bar
- ↔️ Stretches the task panel to the full width and height of the window
- 🔢 Makes the question-number strip slimmer
- 📏 Widens the code column (60% → 70%) and makes the editor taller (70% → 78%)
- 💾 Remembers whether it was on, so the next task opens the same way

### 🧑‍💻 Better code editor (always on)
- 🔠 Bigger font (16px) with more space between lines
- 🔍 Ctrl + mouse wheel to zoom the code
- 🌈 Bracket pairs in matching colors, with guide lines for brackets and indentation
- ⋯ Indentation shown as faint dots (handy for Python 🐍)
- ↩️ Long lines wrap instead of scrolling sideways
- 🧈 Smooth scrolling and smooth cursor movement
- 📦 Editor resizes itself when its box changes size

The read-only example boxes in the instructions are left as they are.

### 🟡 Toggle button
- 📍 Round yellow button at the top right, just below the top bar (moves to the very top in maximize mode)
- 💬 Tooltip on hover showing what it will do and the shortcut

## 📥 Installation

The extension isn't on the Chrome Web Store, so you load it yourself:

1. ⬇️ Download this repository (**Code → Download ZIP**) and unzip it, or clone it with git.
2. 🌐 Open `chrome://extensions` in Chrome (or `edge://extensions` in Edge).
3. 🛠️ Turn on **Developer mode** (top right).
4. 📂 Click **Load unpacked** and select the folder that contains `manifest.json`.
5. ✅ Open or refresh a CODO task page. The yellow button appears at the top right.

🔁 **To update:** replace the files with the new version, click the reload arrow on the extension's card in `chrome://extensions`, then refresh the CODO page.

## 🎮 Usage

| Action | How |
| --- | --- |
| 📐 Maximize / restore | Click the yellow button, or press **Alt+M** |
| 🔍 Zoom the code | Hold **Ctrl** and scroll the mouse wheel over the editor |

## ⚙️ How it works

| File | What it does |
| --- | --- |
| 📋 `manifest.json` | Tells Chrome which scripts and styles to load into pages |
| 🔘 `content.js` | Adds the button when a task page appears, and toggles maximize mode by adding or removing the `codo-max` class on the page's `<html>` element |
| 🎨 `styles.css` | All the visual changes. Rules that start with `html.codo-max` only apply in maximize mode; they use `!important` to override CODO's inline sizes |
| ✍️ `monaco-tweaks.js` | Runs inside the page itself (`"world": "MAIN"`) so it can reach the Monaco editor, and applies the editor settings with `editor.updateOptions()` |

👀 CODO is a single-page app, so the extension watches the page for changes instead of running once. The button is added when the task panel appears and removed when it goes away, and new editors (created when you switch questions) are picked up within a second.

🔒 The extension needs no special permissions. It doesn't read your data, store anything outside your browser, or contact any server.

## 🔧 Customizing

- ✍️ **Editor settings:** edit the `OPTIONS` object at the top of `monaco-tweaks.js`. Any [Monaco editor option](https://microsoft.github.io/monaco-editor/typedoc/interfaces/editor.IEditorOptions.html) works there.
- 📏 **Layout sizes:** edit the widths and heights in the `/* 4. Make the code area bigger */` section of `styles.css`.
- 🎯 **Only run on CODO:** the extension is set to run on all sites (it only shows the button where it finds a CODO task panel). To limit it, replace `"<all_urls>"` in both entries of `manifest.json` with CODO's address, for example `"https://example-codo-site.com/*"`.

🔁 After any change, reload the extension in `chrome://extensions` and refresh the page.

## 🐛 Known limitations

- 🏷️ Some selectors rely on CODO's generated class names (such as `css-1wkwmmc` and `css-tuxzvu`). If CODO updates its site, these can change and part of the layout may stop being hidden. The fix is usually to update one selector in `styles.css`.
- 🧩 The editor tweaks depend on CODO loading Monaco as a global `monaco` object. If the editor looks unchanged, open the console (F12) and run `monaco.editor.getEditors()`; if that errors, CODO has changed how it loads the editor.
