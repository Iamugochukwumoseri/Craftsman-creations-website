#!/usr/bin/env python3
"""Craftsman launch tags. Run inside the site folder, with your live address:

    python3 launch.py https://iamugochukwumoseri.github.io/Craftsman-creations-website

Adds favicon, share-preview, canonical and structured-data tags to every page, links the Enugu and Asaba
pages in the footer, and writes sitemap.xml and robots.txt. Safe to re-run (it replaces its own block).
"""
import re, sys, glob, json, datetime

if len(sys.argv) < 2:
    sys.exit(__doc__)
DOM = sys.argv[1].rstrip('/')
PHONE, EMAIL = '+2349064241183', 'thecraftsmancreations42@gmail.com'
SAME = ['https://www.instagram.com/thecraftsmancreations', 'https://www.tiktok.com/@the.craftsman.cre',
        'https://www.facebook.com/share/19JzKryv43/', 'https://x.com/craftmancreat']
PLACES = {'enugu.html': ('Obiagu', 'Enugu', 'Enugu State'), 'asaba.html': ('Opposite CAN junction', 'Asaba', 'Delta State')}

def jsonld(name, url, desc):
    if name == 'index.html':
        d = {'@type': 'Organization', 'name': 'Craftsman', 'url': url, 'logo': DOM + '/img/icon-512.png', 'sameAs': SAME}
    elif name in PLACES:
        street, city, region = PLACES[name]
        d = {'@type': 'LocalBusiness', 'name': 'Craftsman', 'description': desc, 'url': url, 'image': DOM + '/img/og.jpg', 'telephone': PHONE, 'email': EMAIL,
             'address': {'@type': 'PostalAddress', 'streetAddress': street, 'addressLocality': city, 'addressRegion': region, 'addressCountry': 'NG'},
             'openingHoursSpecification': [{'@type': 'OpeningHoursSpecification', 'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], 'opens': '08:00', 'closes': '18:00'}],
             'sameAs': SAME}
    else:
        return ''
    return '<script type="application/ld+json">%s</script>\n' % json.dumps({'@context': 'https://schema.org', **d})

pages = sorted(f for f in glob.glob('*.html'))
for f in pages:
    s = open(f).read()
    s = re.sub(r'<!-- launch:start -->.*?<!-- launch:end -->\n?', '', s, flags=re.S)
    s = re.sub(r'<base href="[^"]*"><!-- launch:base -->\n?', '', s)
    title = re.search(r'<title>(.*?)</title>', s, re.S).group(1)
    m = re.search(r'<meta name="description" content="([^"]*)"', s); desc = m.group(1) if m else ''
    url = DOM + '/' + ('' if f == 'index.html' else f)
    b = ['<!-- launch:start -->', '<link rel="icon" href="%s/favicon.ico" sizes="48x48">' % DOM, '<link rel="icon" type="image/png" sizes="32x32" href="%s/img/favicon-32.png">' % DOM,
         '<link rel="apple-touch-icon" href="%s/img/apple-touch-icon.png">' % DOM, '<link rel="manifest" href="%s/site.webmanifest">' % DOM, '<meta name="theme-color" content="#0a0a0a">']
    if f == '404.html':
        b.append('<meta name="robots" content="noindex">')
        s = s.replace('<head>', '<head>\n<base href="%s/"><!-- launch:base -->' % DOM, 1)
    else:
        b += ['<link rel="canonical" href="%s">' % url, '<meta property="og:type" content="website">', '<meta property="og:site_name" content="Craftsman">',
              '<meta property="og:title" content="%s">' % title, '<meta property="og:description" content="%s">' % desc, '<meta property="og:url" content="%s">' % url,
              '<meta property="og:image" content="%s/img/og.jpg">' % DOM, '<meta name="twitter:card" content="summary_large_image">']
        if f == 'index.html' or f in PLACES: b.append(jsonld(f, url, desc).rstrip())
    b.append('<!-- launch:end -->')
    s = s.replace('</head>', '\n'.join(b) + '\n</head>', 1)
    if 'href="enugu.html"' not in s:
        s = re.sub(r'(<a href="contact\.html">Contact</a>)(\s*</div>)', r'\1\n        <a href="enugu.html">Enugu</a>\n        <a href="asaba.html">Asaba</a>\2', s)
    open(f, 'w').write(s)

today = datetime.date.today().isoformat()
urls = ['' if f == 'index.html' else f for f in pages if f != '404.html']
open('sitemap.xml', 'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    ''.join('  <url><loc>%s/%s</loc><lastmod>%s</lastmod></url>\n' % (DOM, u, today) for u in urls) + '</urlset>\n')
open('robots.txt', 'w').write('User-agent: *\nAllow: /\n\nSitemap: %s/sitemap.xml\n' % DOM)
print('patched %d pages, sitemap has %d urls' % (len(pages), len(urls)))
