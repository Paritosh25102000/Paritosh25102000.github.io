"""Builds resume.html from the content below and prints it to PDF with headless Chromium."""
import asyncio, html, re, sys, json
from pathlib import Path
from playwright.async_api import async_playwright
HERE = Path(__file__).parent
VARIANT = sys.argv[1] if len(sys.argv) > 1 else 'updated'

def md(s):
    """**bold**, _italic_, [text](url) -> HTML."""
    s = html.escape(s, quote=False)
    s = re.sub(r'\[([^\]]+)\]\(([^)]+)\)', r'<a href="\2">\1</a>', s)
    s = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', s)
    s = re.sub(r'(?<![\w/])_(.+?)_(?![\w])', r'<i>\1</i>', s)
    return s
GAP = '\u2003\u2003'

C = json.loads((HERE / f'content-{VARIANT}.json').read_text())

def row(left, place, when):
    return f'<div class="row"><span class="l">{left}</span><span class="r">{md(place)}\u2003<span class="wh">{md(when)}</span></span></div>'

parts = []
c = C['contact']
parts.append(f'<h1>{md(C["name"])}</h1>')
parts.append('<p class="contact">' + GAP.join(md(x) for x in c) + '</p>')
parts.append('<h2>Education</h2>')
for e in C['education']:
    parts.append(row(f'{md(e["school"])}, {md(e["degree"])}, {md(e["gpa"])}', e['place'], e['when']))
parts.append('<h2>Experience</h2>')
for j in C['experience']:
    left = f'{md(j["org"])}' + (f' <i>{md(j["about"])}</i>' if j.get('about') else '') + f', <span class="m">{md(j["role"])}</span>'
    parts.append('<div class="job">' + row(left, j['place'], j['when']) + '<ul>' + ''.join(f'<li>{md(b)}</li>' for b in j['bullets']) + '</ul></div>')
parts.append('<h2>Projects</h2>')
for p in C['projects']:
    parts.append(f'<p class="proj">{md(p[0])} ({md(p[1])}): {md(p[2])}</p>' if len(p) == 3 else f'<p class="proj">{md(p[0])}: {md(p[1])}</p>')
parts.append('<h2>Leadership &amp; Research</h2>')
for j in C['positions']:
    left = f'{md(j["org"])}, <span class="m">{md(j["role"])}</span>'
    body = ('<ul>' + ''.join(f'<li>{md(b)}</li>' for b in j['desc']) + '</ul>') if isinstance(j['desc'], list) else f'<p class="desc">{md(j["desc"])}</p>'
    parts.append('<div class="pos">' + row(left, j['place'], j['when']) + body + '</div>')
parts.append('<h2>Skills</h2>')
for k, v in C['skills']:
    parts.append(f'<p class="skill"><b>{md(k)}:</b> {md(v)}</p>')

css = (HERE / 'resume.css').read_text()
doc = f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><title>{C["title"]}</title><style>{css}</style></head>
<body><main>{"".join(parts)}</main></body></html>'''
(HERE / f'resume-{VARIANT}.html').write_text(doc)

async def main():
    async with async_playwright() as pw:
        b = await pw.chromium.launch(**({'executable_path': __import__('os').environ['CHROME_PATH']} if __import__('os').environ.get('CHROME_PATH') else {}))
        pg = await b.new_page()
        await pg.goto((HERE / f'resume-{VARIANT}.html').as_uri())
        await pg.evaluate('document.fonts.ready')
        await pg.pdf(path=str(HERE / f'resume-{VARIANT}.pdf'), format='Letter', print_background=True,
                     margin={'top': '0', 'bottom': '0', 'left': '0', 'right': '0'})
        await b.close()
asyncio.run(main())
print('wrote', HERE / f'resume-{VARIANT}.pdf')
