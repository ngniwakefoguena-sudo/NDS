"""Génère les images d'aperçu (partage WhatsApp, Facebook, LinkedIn) dans static/images/og. Usage : python3 scripts/apercus.py"""
import base64, pathlib
from playwright.sync_api import sync_playwright
R = pathlib.Path(__file__).resolve().parent.parent / 'static'
b64 = lambda p: base64.b64encode((R / p).read_bytes()).decode()
FONT, TXT, LOGO = b64('fonts/saira.woff2'), b64('fonts/instrument.woff2'), b64('images/logo-mark.webp')
FR, EN = 'Devis gratuit sous 24 h', 'Free quote within 24 hours'
C = [
 ('accueil', 'Agence web et IA, partout dans le monde', 'nds-neon', FR), ('accueil-en', 'Web development company and AI agency', 'nds-neon', EN),
 ('services', 'Nos services web, mobile et IA', 'nodes-neon', FR), ('services-en', 'Our web, mobile and AI services', 'nodes-neon', EN),
 ('contact', 'Demandez votre devis gratuit', 'envelope-tech', 'Réponse sous 24 h'), ('estimation', 'Prix de votre site ou application en 1 minute', 'calc-tech', 'Simulateur gratuit'),
 ('afrique', 'Création de site web et application en Afrique', 'globe-tech', 'Paiement Mobile Money, devis sous 24 h'),
 ('creation-site-web', 'Création de site internet professionnel', 'site-tech', 'Dès 1 500 €, devis gratuit'), ('creation-site-web-en', 'Professional website development', 'site-tech', 'From €1,500, free quote'),
 ('application-mobile', 'Création d’application mobile iOS et Android', 'phone-tech', 'Dès 3 000 €, devis gratuit'), ('application-mobile-en', 'iOS and Android app development', 'phone-tech', 'From €3,000, free quote'),
 ('intelligence-artificielle', 'Agents IA et chatbots pour votre entreprise', 'chat-tech', 'Dès 5 000 €, devis gratuit'), ('intelligence-artificielle-en', 'AI agents and chatbots for business', 'chat-tech', 'From €5,000, free quote'),
 ('automatisation-n8n', 'Automatisation avec l’IA et n8n', 'nodes-neon', 'Dès 5 000 €, audit gratuit'), ('automatisation-n8n-en', 'AI automation with n8n', 'nodes-neon', 'From €5,000, free audit'),
 ('marketing-digital-seo', 'Référencement Google et visibilité IA', 'bars-neon', 'Dès 5 000 €, devis gratuit'), ('marketing-digital-seo-en', 'Rank on Google and in AI search', 'bars-neon', 'From €5,000, free quote'),
 ('generation-de-leads', 'Génération de leads B2B et B2C', 'funnel-neon', FR), ('generation-de-leads-en', 'B2B and B2C lead generation', 'funnel-neon', EN),
 ('data-engineering', 'Tableaux de bord sur mesure', 'data-tech', FR), ('data-engineering-en', 'Custom business dashboards', 'data-tech', EN),
 ('formation', 'Formation IA pour entreprise', 'cap-tech', FR), ('formation-en', 'AI training for teams', 'cap-tech', EN),
 ('design-ui-ux', 'Design UI/UX de sites et d’applications', 'cursor-neon', FR), ('design-ui-ux-en', 'UI/UX design for websites and apps', 'cursor-neon', EN),
 ('backend-api', 'Développement API et backend sur mesure', 'server-tech', FR), ('backend-api-en', 'Custom backend and API development', 'server-tech', EN),
]
H = '''<style>@font-face{font-family:S;src:url(data:font/woff2;base64,%s);font-weight:400 800;size-adjust:116%%}@font-face{font-family:I;src:url(data:font/woff2;base64,%s);font-weight:400 700}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:#090b08;color:#f2f5ec;position:relative;overflow:hidden;font-family:I}
.o{position:absolute;right:-70px;top:-10px;width:730px;height:650px;object-fit:contain}.l{position:absolute;left:64px;top:56px;display:flex;gap:18px;align-items:center;font:700 34px/1 S}.l img{width:66px}
h1{position:absolute;left:64px;top:176px;width:590px;font:750 80px/.98 S;text-wrap:balance}.p{position:absolute;left:64px;bottom:60px;background:#b4e62e;color:#090b08;font:650 30px/1 I;padding:20px 28px;border-radius:18px 0;corner-shape:bevel}</style>
<img class=o src="data:image/webp;base64,%s"><div class=l><img src="data:image/webp;base64,%s">Norbert Digital Service</div><h1>%s</h1><div class=p>%s</div>'''
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    g = b.new_page(viewport={'width': 1200, 'height': 630})
    for name, title, shape, pill in C:
        g.set_content(H % (FONT, TXT, b64(f'images/3d/{shape}.webp'), LOGO, title, pill)); g.evaluate('document.fonts.ready')
        g.screenshot(path=str(R / f'images/og/{name}.jpg'), type='jpeg', quality=84)
        assert g.evaluate("document.querySelector('h1').getBoundingClientRect().bottom < document.querySelector('.p').getBoundingClientRect().top - 8"), name
    b.close()
