import linkifyHtml from 'linkify-html/src/linkify-html.mjs';
import htmlOptions from './html/options.mjs';
import { expect } from 'chai';

const svg = [
	'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 801.197 614.273">',
	'<rect height="304" width="554" y="50" x="50" stroke="#000" fill="#ff0000" />',
	'<rect height="304" width="554" y="150" x="131" stroke="#000" fill="#fff" />',
	'</svg>',
].join('');

describe('linkify-html', () => {
	// For each element in this array
	// [0] - Original text
	// [1] - Linkified with default options
	// [2] - Linkified with new options
	const tests = [
		['Test with no links', 'Test with no links', 'Test with no links'],
		[
			'The URL is google.com and the email is <strong>test@example.com</strong><br>',
			'The URL is <a href="http://google.com">google.com</a> and the email is <strong><a href="mailto:test@example.com">test@example.com</a></strong><br>',
			'The URL is <span href="https://google.com" class="my-linkify-class" target="_parent" rel="nofollow" onclick="console.log(\'Hello World!\')">google.com</span> and the email is <strong><span href="mailto:test@example.com?subject=Hello%20from%20Linkify" class="my-linkify-class" target="_parent" rel="nofollow" onclick="console.log(\'Hello World!\')">test@example.com</span></strong><br>',
		],
		[
			'Super long maps URL https://www.google.ca/maps/@43.472082,-80.5426668,18z?hl=en, a #hash-tag, and an email: test.wut.yo@gmail.co.uk!',
			'Super long maps URL <a href="https://www.google.ca/maps/@43.472082,-80.5426668,18z?hl=en">https://www.google.ca/maps/@43.472082,-80.5426668,18z?hl=en</a>, a #hash-tag, and an email: <a href="mailto:test.wut.yo@gmail.co.uk">test.wut.yo@gmail.co.uk</a>!',
			'Super long maps URL <span href="https://www.google.ca/maps/@43.472082,-80.5426668,18z?hl=en" class="my-linkify-class" target="_parent" rel="nofollow" onclick="console.log(\'Hello World!\')">https://www.google.ca/maps/@43.472082,-8…</span>, a #hash-tag, and an email: <span href="mailto:test.wut.yo@gmail.co.uk?subject=Hello%20from%20Linkify" class="my-linkify-class" target="_parent" rel="nofollow" onclick="console.log(\'Hello World!\')">test.wut.yo@gmail.co.uk</span>!',
		],
		[
			'This link is already in an anchor tag <a href="#bro">google.com</a> LOL and this one <h1>isnt http://github.com</h1><br />',
			'This link is already in an anchor tag <a href="#bro">google.com</a> LOL and this one <h1>isnt <a href="http://github.com">http://github.com</a></h1><br />',
			'This link is already in an anchor tag <a href="#bro">google.com</a> LOL and this one <h1>isnt <span href="http://github.com" class="my-linkify-class" target="_parent" rel="nofollow" onclick="console.log(\'Hello World!\')">http://github.com</span></h1><br />',
		],
		[
			'Unterminated anchor tag <a href="http://google.com"> This <em>is a link google.com</em> and this works!! https://reddit.com/r/photography/',
			'Unterminated anchor tag <a href="http://google.com"> This <em>is a link google.com</em> and this works!! https://reddit.com/r/photography/',
			'Unterminated anchor tag <a href="http://google.com"> This <em>is a link google.com</em> and this works!! https://reddit.com/r/photography/',
		],
		[
			'Ignore tags like <script>const a = {}; a.ca = "Hello";</script> and <style>b.com {color: blue;}</style>',
			'Ignore tags like <script>const a = {}; <a href="http://a.ca">a.ca</a> = "Hello";</script> and <style><a href="http://b.com">b.com</a> {color: blue;}</style>',
			'Ignore tags like <script>const a = {}; a.ca = "Hello";</script> and <style>b.com {color: blue;}</style>',
		],
		[
			'Link followed by nbsp escape sequence https://github.com&nbsp;',
			'Link followed by nbsp escape sequence <a href="https://github.com">https://github.com</a>\u00a0',
			'Link followed by nbsp escape sequence <span href="https://github.com" class="my-linkify-class" target="_parent" rel="nofollow" onclick="console.log(\'Hello World!\')">https://github.com</span>\u00a0',
		],
		[
			'Link surrounded by encoded quotes &quot;http://google.com&quot;',
			'Link surrounded by encoded quotes "<a href="http://google.com">http://google.com</a>"',
			'Link surrounded by encoded quotes "<span href="http://google.com" class="my-linkify-class" target="_parent" rel="nofollow" onclick="console.log(\'Hello World!\')">http://google.com</span>"',
		],
		[
			'https:&#x2F;&#x2F;html5-chat.com&#x2F;',
			'<a href="https://html5-chat.com/">https://html5-chat.com/</a>',
			'<span href="https://html5-chat.com/" class="my-linkify-class" target="_parent" rel="nofollow" onclick="console.log(\'Hello World!\')">https://html5-chat.com/</span>',
		],
		[
			'Surrounded by lt/gt symbols &lt;http://nu.nl&gt;',
			'Surrounded by lt/gt symbols &lt;<a href="http://nu.nl">http://nu.nl</a>&gt;',
			'Surrounded by lt/gt symbols &lt;<span href="http://nu.nl" class="my-linkify-class" target="_parent" rel="nofollow" onclick="console.log(\'Hello World!\')">http://nu.nl</span>&gt;',
		],
		[
			'http://xml.example.com/pub.dtd?a=1&b=2',
			'<a href="http://xml.example.com/pub.dtd?a=1&b=2">http://xml.example.com/pub.dtd?a=1&b=2</a>',
			'<span href="http://xml.example.com/pub.dtd?a=1&b=2" class="my-linkify-class" target="_parent" rel="nofollow" onclick="console.log(\'Hello World!\')">http://xml.example.com/pub.dtd?a=1&b=2</span>',
		],
		[svg, svg, svg],
		[
			'Does nl2br.com work?\nYes',
			'Does <a href="http://nl2br.com">nl2br.com</a> work?\nYes',
			'Does <span href="https://nl2br.com" class="my-linkify-class" target="_parent" rel="nofollow" onclick="console.log(\'Hello World!\')">nl2br.com</span> work?<br />Yes',
		],
		[
			'<p>Here is a link and an extra space: google.com &nbsp;</p><p>Here is a link and a greater-than: google.com &gt;</p><p>Here is a link and an ellipsis: google.com &hellip;</p>',
			'<p>Here is a link and an extra space: <a href="http://google.com">google.com</a> \u00a0</p><p>Here is a link and a greater-than: <a href="http://google.com">google.com</a> &gt;</p><p>Here is a link and an ellipsis: <a href="http://google.com">google.com</a> &hellip;</p>',
			'<p>Here is a link and an extra space: <span href="https://google.com" class="my-linkify-class" target="_parent" rel="nofollow" onclick="console.log(\'Hello World!\')">google.com</span> \u00a0</p><p>Here is a link and a greater-than: <span href="https://google.com" class="my-linkify-class" target="_parent" rel="nofollow" onclick="console.log(\'Hello World!\')">google.com</span> &gt;</p><p>Here is a link and an ellipsis: <span href="https://google.com" class="my-linkify-class" target="_parent" rel="nofollow" onclick="console.log(\'Hello World!\')">google.com</span> &hellip;</p>',
		],
	];

	let options;

	before(() => {
		options = {
			tagName: 'span',
			target: '_parent',
			nl2br: true,
			className: 'my-linkify-class',
			defaultProtocol: 'https',
			rel: 'nofollow',
			attributes: {
				onclick: "console.log('Hello World!')",
			},
			format(val) {
				return val.truncate(40);
			},
			formatHref: {
				email: (href) => href + '?subject=Hello%20from%20Linkify',
			},
			ignoreTags: ['script', 'style'],
		};
	});

	it('Works with default options', () => {
		tests.map(function (test) {
			expect(linkifyHtml(test[0])).to.be.eql(test[1]);
		});
	});

	it('Works with overriden options (general)', () => {
		tests.map(function (test) {
			expect(linkifyHtml(test[0], options)).to.be.eql(test[2]);
		});
	});

	it('Works with truncate options (truncate has priority in formatting chars)', () => {
		options.truncate = 30;

		expect(
			linkifyHtml('Super long maps URL https://www.google.ca/maps/@43.472082,-80.5426668,18z?hl=en', options),
		).to.be.eql(
			'Super long maps URL <span href="https://www.google.ca/maps/@43.472082,-80.5426668,18z?hl=en" class="my-linkify-class" target="_parent" rel="nofollow" onclick="console.log(\'Hello World!\')">https://www.google.ca/maps/@43…</span>',
		);
	});

	it('Works with overriden options (validate)', () => {
		const optionsValidate = {
			validate: {
				url: function (text) {
					return /^(http|ftp)s?:\/\//.test(text) || text.slice(0, 3) === 'www';
				},
			},
		};

		const testsValidate = [
			['1.Test with no links', '1.Test with no links'],
			[
				'2.The URL is google.com and the email is <strong>test@example.com</strong>',
				'2.The URL is google.com and the email is <strong><a href="mailto:test@example.com">test@example.com</a></strong>',
			],
			[
				'3.Super long maps URL https://www.google.ca/maps/@43.472082,-80.5426668,18z?hl=en, a #hash-tag, and an email: test.wut.yo@gmail.co.uk!',
				'3.Super long maps URL <a href="https://www.google.ca/maps/@43.472082,-80.5426668,18z?hl=en">https://www.google.ca/maps/@43.472082,-80.5426668,18z?hl=en</a>, a #hash-tag, and an email: <a href="mailto:test.wut.yo@gmail.co.uk">test.wut.yo@gmail.co.uk</a>!',
			],
			[
				'4a.This link is already in an anchor tag <a href="#bro">google.com</a> LOL and this one <h1>isnt http://github.com</h1>',
				'4a.This link is already in an anchor tag <a href="#bro">google.com</a> LOL and this one <h1>isnt <a href="http://github.com">http://github.com</a></h1>',
			],
			[
				'4b.This link is already in an anchor tag <a href="#bro">google.com</a> LOL and this one <h1>isnt github.com</h1>',
				'4b.This link is already in an anchor tag <a href="#bro">google.com</a> LOL and this one <h1>isnt github.com</h1>',
			],
			[
				'5.Unterminated anchor tag <a href="http://google.com"> This <em>is a link google.com</em> and this works!! https://reddit.com/r/photography/',
				'5.Unterminated anchor tag <a href="http://google.com"> This <em>is a link google.com</em> and this works!! https://reddit.com/r/photography/',
			],
		];

		testsValidate.map(function (test) {
			expect(linkifyHtml(test[0], optionsValidate)).to.be.eql(test[1]);
		});
	});

	it('Works with HTML and default options', () => {
		const linkified = linkifyHtml(htmlOptions.original);
		expect(linkified).to.be.oneOf(htmlOptions.linkified);
	});

	it('Works with HTML and overriden options', () => {
		const linkified = linkifyHtml(htmlOptions.original, htmlOptions.altOptions);
		expect(linkified).to.be.oneOf(htmlOptions.linkifiedAlt);
	});

	it('Obeys ignoreClasses option', () => {
		const input =
			'<p class="linkify-ignore other">ignore.example.com</p>' +
			'<p class="other">link.example.com</p>' +
			'<img class="linkify-ignore" />after.example.com';
		expect(linkifyHtml(input, { ignoreClasses: ['linkify-ignore'] })).to.equal(
			'<p class="linkify-ignore other">ignore.example.com</p>' +
				'<p class="other"><a href="http://link.example.com">link.example.com</a></p>' +
				'<img class="linkify-ignore" /><a href="http://after.example.com">after.example.com</a>',
		);
	});

	it('Treats null target options properly', () => {
		let linkified = linkifyHtml('http://google.com', { target: { url: null } });
		expect(linkified).to.be.eql('<a href="http://google.com">http://google.com</a>');

		linkified = linkifyHtml('http://google.com', { target: null });
		expect(linkified).to.be.eql('<a href="http://google.com">http://google.com</a>');
	});

	it('Handles HTML with doctype', () => {
		const input = `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
		<html xmlns="http://www.w3.org/1999/xhtml" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:rn="http://schemas.rightnow.com/crm/document">
		<head>
		<link rel="stylesheet" type="text/css" href="style.css">
		</head>
		<body style="FONT-FAMILY: Segoe UI, Verdana, sans-serif">

		<div>
		<div id="checksum" align="right">
		<span style="font-size: 1pt">
		[---002:000651:00385---]
		</span>
		</div>
		</div>
		</body>
		</html>`;
		expect(linkifyHtml(input)).to.eql(input); // no change
	});

	it('Handles mixed-language content', () => {
		const input =
			'這禮拜是我們新的循環 (3/23-4/19), 我將於這週日給 Jeffrey 補課，並且我們會在這期間選另外一個可以上課的日期。';
		expect(linkifyHtml(input)).to.be.ok;
	});

	it('Handles complex email page', () => {
		expect(linkifyHtml(htmlOptions.email)).to.be.ok;
	});

	it('Preserves escaped ampersands in text, attributes, ignored tags, and links', () => {
		expect(linkifyHtml('<p>Type &amp;lt;script&amp;gt; to see a tag</p>')).to.eql(
			'<p>Type &amp;lt;script&amp;gt; to see a tag</p>',
		);
		expect(linkifyHtml('<p title="&amp;lt;">x</p>')).to.eql('<p title="&amp;lt;">x</p>');
		expect(linkifyHtml('<p title="&amp;quot;">x</p>')).to.eql('<p title="&amp;quot;">x</p>');
		expect(linkifyHtml('<p>&amp;hellip;</p>')).to.eql('<p>&amp;hellip;</p>');
		expect(linkifyHtml('<p>R&amp;D</p>')).to.eql('<p>R&amp;D</p>');
		expect(linkifyHtml('<p>&amp;amp;lt;</p>')).to.eql('<p>&amp;amp;lt;</p>');
		expect(linkifyHtml('<p>&#38;lt;script&#x26;gt;</p>')).to.eql('<p>&amp;lt;script&amp;gt;</p>');
		expect(linkifyHtml('<p>See google.com &amp;lt;tag&amp;gt; &hellip; &copy;</p>')).to.eql(
			'<p>See <a href="http://google.com">google.com</a> &amp;lt;tag&amp;gt; &hellip; &copy;</p>',
		);
		expect(linkifyHtml('<p>example.com&amp;lt;tag&amp;gt;</p>')).to.eql(
			'<p><a href="http://example.com">example.com</a>&amp;lt;tag&amp;gt;</p>',
		);
		expect(linkifyHtml('<p>http://example.com/?a=1&amp;copy=2</p>')).to.eql(
			'<p><a href="http://example.com/?a=1&amp;copy=2">http://example.com/?a=1&amp;copy=2</a></p>',
		);
		expect(linkifyHtml('<p>example.com/?a=1&amp;copy=2</p>')).to.eql(
			'<p><a href="http://example.com/?a=1&amp;copy=2">example.com/?a=1&amp;copy=2</a></p>',
		);
		expect(linkifyHtml('<p>http://example.com/?a=1&amp;</p>')).to.eql(
			'<p><a href="http://example.com/?a=1&amp;">http://example.com/?a=1&amp;</a></p>',
		);
		expect(linkifyHtml('<p>http://example.com/?a=1&amp;copy=2</p>', { truncate: 26 })).to.eql(
			'<p><a href="http://example.com/?a=1&amp;copy=2">http://example.com/?a=1&amp;co…</a></p>',
		);
		expect(linkifyHtml('<a href="http://example.com/?a=1&amp;copy=2">Type &amp;lt;</a>')).to.eql(
			'<a href="http://example.com/?a=1&amp;copy=2">Type &amp;lt;</a>',
		);
		expect(linkifyHtml('<p>google.com\n&amp;lt;tag&amp;gt;</p>', { nl2br: true })).to.eql(
			'<p><a href="http://google.com">google.com</a><br />&amp;lt;tag&amp;gt;</p>',
		);
		expect(linkifyHtml('<p class="a&amp;b">google.com</p>', { ignoreClasses: ['a&b'] })).to.eql(
			'<p class="a&amp;b">google.com</p>',
		);
		expect(
			linkifyHtml('<p>https://example.com/?a=1&amp;copy=2</p>', {
				format: (v) => v.replace(/^https?:\/\//, ''),
			}),
		).to.eql('<p><a href="https://example.com/?a=1&amp;copy=2">example.com/?a=1&amp;copy=2</a></p>');
		expect(
			linkifyHtml('<p>https://example.com/?a=1&amp;copy=2</p>', {
				format: (v) => v.replace(/^https?:\/\//, ''),
				truncate: 18,
			}),
		).to.eql('<p><a href="https://example.com/?a=1&amp;copy=2">example.com/?a=1&amp;c…</a></p>');
		expect(
			linkifyHtml('<p>http://example.com/?a=1&amp;copy=2</p>', {
				formatHref: (h) => '/redirect?url=' + h,
			}),
		).to.eql(
			'<p><a href="/redirect?url=http://example.com/?a=1&amp;copy=2">http://example.com/?a=1&amp;copy=2</a></p>',
		);
		expect(
			linkifyHtml('<p>http://example.com/?a=1&amp;copy=2/</p>', {
				formatHref: (h) => h.replace(/^http:/, 'https:').replace(/\/$/, ''),
			}),
		).to.eql('<p><a href="https://example.com/?a=1&amp;copy=2">http://example.com/?a=1&amp;copy=2/</a></p>');
	});
});
