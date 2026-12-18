"""Génère les images d'aperçu (partage WhatsApp, Facebook, LinkedIn) dans static/images/og. Usage : python3 scripts/apercus.py"""
import base64, pathlib
from playwright.sync_api import sync_playwright
R = pathlib.Path(__file__).resolve().parent.parent / 'static'
b64 = lambda p: base64.b64encode((R / p).read_bytes()).decode()
FONT, TXT, LOGO = b64('fonts/sora.woff2'), b64('fonts/instrument.woff2'), b64('images/logo-mark.webp')
FR, EN = 'Devis gratuit sous 24 h', 'Free quote within 24 hours'
C = [
 ('accueil', 'Agence web et IA, partout dans le monde', 'site', FR), ('accueil-en', 'Web development company and AI agency', 'site', EN),
 ('services', 'Nos services web, mobile et IA', '3d-services', FR), ('services-en', 'Our web, mobile and AI services', '3d-services', EN),
 ('contact', 'Demandez votre devis gratuit', '3d-contact', 'Réponse sous 24 h'), ('estimation', 'Prix de votre site ou application en 1 minute', '3d-devis', 'Simulateur gratuit'),
 ('afrique', 'Création de site web et application en Afrique', '3d-afrique', 'Paiement Mobile Money, devis sous 24 h'),
 ('creation-site-web', 'Création de site internet professionnel', '3d-boutique', 'Dès 1 500 €, devis gratuit'), ('creation-site-web-en', 'Professional website development', '3d-boutique', 'From €1,500, free quote'),
 ('application-mobile', 'Création d’application mobile iOS et Android', 'application', 'Dès 3 000 €, devis gratuit'), ('application-mobile-en', 'iOS and Android app development', 'application', 'From €3,000, free quote'),
 ('intelligence-artificielle', 'Agents IA et chatbots pour votre entreprise', 'ia', 'Dès 5 000 €, devis gratuit'), ('intelligence-artificielle-en', 'AI agents and chatbots for business', 'ia', 'From €5,000, free quote'),
 ('automatisation-n8n', 'Automatisation avec l’IA et n8n', 'automatisation', 'Dès 5 000 €, audit gratuit'), ('automatisation-n8n-en', 'AI automation with n8n', 'automatisation', 'From €5,000, free audit'),
 ('marketing-digital-seo', 'Référencement Google et visibilité IA', 'seo', 'Dès 5 000 €, devis gratuit'), ('marketing-digital-seo-en', 'Rank on Google and in AI search', 'seo', 'From €5,000, free quote'),
 ('generation-de-leads', 'Génération de leads B2B et B2C', 'leads', FR), ('generation-de-leads-en', 'B2B and B2C lead generation', 'leads', EN),
 ('data-engineering', 'Tableaux de bord sur mesure', '3d-data', FR), ('data-engineering-en', 'Custom business dashboards', '3d-data', EN),
 ('formation', 'Formation IA pour entreprise', '3d-formation', FR), ('formation-en', 'AI training for teams', '3d-formation', EN),
 ('design-ui-ux', 'Design UI/UX de sites et d’applications', '3d-design', FR), ('design-ui-ux-en', 'UI/UX design for websites and apps', '3d-design', EN),
 ('backend-api', 'Développement API et backend sur mesure', '3d-backend', FR), ('backend-api-en', 'Custom backend and API development', '3d-backend', EN),
]
H = '''<style>@font-face{font-family:S;src:url(data:font/woff2;base64,%s);font-weight:400 800;size-adjust:92%%}@font-face{font-family:I;src:url(data:font/woff2;base64,%s);font-weight:400 700}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:#0b0c0b;color:#f2f5ec;position:relative;overflow:hidden;font-family:I}
.o{position:absolute;right:0;top:0;width:600px;height:630px;object-fit:cover;border-radius:48px 0 0 48px}.l{position:absolute;left:64px;top:56px;display:flex;gap:16px;align-items:center;font:650 27px/1 S}.l img{width:66px}
h1{position:absolute;left:64px;top:170px;width:510px;font:650 54px/1.12 S;letter-spacing:-.03em;text-wrap:balance}.p{position:absolute;left:64px;bottom:60px;background:#b4e62e;color:#0b0c0b;font:650 26px/1 I;padding:18px 26px;border-radius:40px}</style>
<img class=o src="data:image/webp;base64,%s"><div class=l><img src="data:image/webp;base64,%s">Norbert Digital Service</div><h1>%s</h1><div class=p>%s</div>'''
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    g = b.new_page(viewport={'width': 1200, 'height': 630})
    for name, title, shape, pill in C:
        g.set_content(H % (FONT, TXT, b64(f'images/nds/{shape}-900.webp'), LOGO, title, pill)); g.evaluate('document.fonts.ready')
        g.screenshot(path=str(R / f'images/og/{name}.jpg'), type='jpeg', quality=84)
        assert g.evaluate("document.querySelector('h1').getBoundingClientRect().bottom < document.querySelector('.p').getBoundingClientRect().top - 8"), name
    b.close()
