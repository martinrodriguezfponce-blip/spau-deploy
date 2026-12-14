import re, sys, os
HERE = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(HERE, 'tr.py')).read())
SRC = '/mnt/project-files/web-spau/index.html'
OUT = '/mnt/project-files/web-spau/vercel/'
SITE = os.path.join(os.path.dirname(HERE), 'site')
os.makedirs(SITE, exist_ok=True)
BASE = 'https://spau-altafulla.vercel.app'
LANGS = {'es': None, 'ca': 0, 'en': 1, 'fr': 2}
LOCALE = {'es': 'es_ES', 'ca': 'ca_ES', 'en': 'en_GB', 'fr': 'fr_FR'}
FILE = {'es': 'index.html', 'ca': 'ca.html', 'en': 'en.html', 'fr': 'fr.html'}
URL = {'es': BASE + '/', 'ca': BASE + '/ca', 'en': BASE + '/en', 'fr': BASE + '/fr'}

src = open(SRC).read()
prefix = open(OUT + 'index.html').read().split('<title>', 1)[0]  # doctype..style reset line
# normalise prefix to Spanish defaults (it may have been overwritten by a previous run)
prefix = re.sub(r'<html lang="[a-z]+">', '<html lang="es">', prefix)
prefix = re.sub(r'<link rel="(?:alternate|canonical)"[^>]*>\n', '', prefix)

def tr(text, i):
    if i is None:
        return text
    core = text.strip()
    if core in T:
        return text.replace(core, T[core][i])
    return text

def tr_attr(m, i):
    name, val = m.group(1), m.group(2)
    if val in T:
        val = T[val][i]
    return f'{name}="{val}"'

def translate(html, lang):
    i = LANGS[lang]
    parts = re.split(r'(<style>.*?</style>|<script type="application/ld\+json">.*?</script>|<script>.*?</script>|<svg.*?</svg>|<[^>]+>)', html, flags=re.S)
    out = []
    for p in parts:
        if not p:
            continue
        if p.startswith('<style>') or p.startswith('<svg'):
            # svg may still carry aria-label; leave as is
            out.append(p)
        elif p.startswith('<script type="application/ld+json">'):
            p = re.sub(r'"description": "([^"]+)"', lambda m: '"description": "' + tr(m.group(1), i) + '"', p)
            out.append(p)
        elif p.startswith('<script>'):
            if i is not None:
                p = re.sub(r'(name|meta|price):"([^"]+)"', lambda m: f'{m.group(1)}:"{tr(m.group(2), i)}"', p)
                p = re.sub(r'WA_TEXT = "([^"]+)"', lambda m: f'WA_TEXT = "{tr(m.group(1), i)}"', p)
                if lang == 'en':
                    p = p.replace('.replace(".", ",")', '')
            out.append(p)
        elif p.startswith('<'):
            if i is not None:
                p = re.sub(r'\b(alt|aria-label|content|data-wa|title)="([^"]*)"', lambda m: tr_attr(m, i), p)
            out.append(p)
        else:
            out.append(tr(p, i))
    html = ''.join(out)
    if lang == 'en':
        html = html.replace('★★★★★ 5,0', '★★★★★ 5.0').replace('data-dec="1">5,0<', 'data-dec="1">5.0<')
    # language switcher state
    html = html.replace(' aria-current="true">ES<', '>ES<')
    html = re.sub(r'(hreflang="%s" lang="%s")>' % (lang, lang), r'\1 aria-current="true">', html)
    return html

def head_extras(lang):
    alts = ''.join(f'<link rel="alternate" hreflang="{l}" href="{URL[l]}">\n' for l in LANGS)
    alts += f'<link rel="alternate" hreflang="x-default" href="{URL["es"]}">\n'
    return f'<link rel="canonical" href="{URL[lang]}">\n' + alts

body_src = src.replace('<meta name="claude:viewport-fit-sides" content="cover">\n', '')
head, rest = body_src.split('</style>', 1)
full_es = prefix + head + '</style>\n</head>\n<body>' + rest.rstrip('\n') + '\n\n</body>\n</html>\n'

for lang in LANGS:
    doc = translate(full_es, lang)
    doc = doc.replace('<html lang="es">', f'<html lang="{lang}">', 1)
    doc = re.sub(r'<meta property="og:locale" content="[^"]+">', f'<meta property="og:locale" content="{LOCALE[lang]}">', doc)
    doc = doc.replace('<title>', head_extras(lang) + '<title>', 1)
    open(OUT + FILE[lang], 'w').write(doc)
    if lang != 'es':
        open(os.path.join(SITE, FILE[lang]), 'w').write(doc)
    print(lang, len(doc))

# preview copy of the Spanish page keeps the artifact form
open(os.path.join(SITE, 'index.html'), 'w').write(src)
