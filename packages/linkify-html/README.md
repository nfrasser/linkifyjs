# linkify-html

[![npm version](https://badge.fury.io/js/linkify-html.svg)](https://www.npmjs.com/package/linkify-html)

[Linkify](https://linkify.js.org/) HTML String Interface. Use `linkify-html` to detect URLs, email addresses and more in strings that contain HTML markup and replace them with anchor `<a>` tags.

## Installation

Install from the command line with NPM

```
npm install linkifyjs linkify-html
```

Import into your JavaScript with `require`

```js
const linkifyHtml = require('linkify-html');
```

or with ES modules

```js
import linkifyHtml from 'linkify-html';
```

## Usage

By default, each text node is linkified separately. Set `linkAcrossInlineTags`
to recognize links that include inline formatting:

```js
linkifyHtml('Visit https://<span>example</span>.com', { linkAcrossInlineTags: true });
// 'Visit <a href="https://example.com">https://<span>example</span>.com</a>'
```

This HTML-only option joins adjacent text across `span`, `b`, `strong`, `i`,
`em`, `u`, `s`, `mark`, `small`, `sub` and `sup`. Existing anchors, ignored
elements, tags with `tabindex` or `contenteditable` and other tags break the
run. A match that would split an element is left alone.

Link options receive the combined plain text. The default renderer keeps the
original formatting unless `format` or `truncate` changes the label. A custom
`render` function controls the entire link, just as for a plain text match.

[Read the full documentation](https://linkify.js.org/docs/linkify-html.html).

## License

MIT
