"""Export the rendered PUBLIC Razor page; never copy private feedback or server code."""
import argparse
import html
import os
from pathlib import Path
import re
import shutil
from urllib.parse import urlsplit
from urllib.request import urlopen

STATIC_JS = r'''/* GitHub Pages edition: browser-only check-in, no server verification. */
(function () {
    "use strict";
    async function post(form, signal) {
        if (signal?.aborted) throw new DOMException("Aborted", "AbortError");
        if (form.id !== "check-in-form") throw new Error("Use the external feedback form.");
        let name = String(new FormData(form).get("CheckIn.Name") || "").trim();
        if (name.length > 28 || /[\u0000-\u001F\u007F-\u009F]/.test(name))
            throw new Error("Use a name of up to 28 characters without control characters.");
        return { ok: true, name: name || "Curious Traveler", message: "BOARDING PASS READY" };
    }
    window.FlightForms = Object.freeze({ post });
})();
'''

def transform(page, feedback_url):
    if 'id="check-in-form"' not in page or 'id="feedback-postcard"' not in page:
        raise ValueError("Expected public portfolio forms not found; refusing to export an unexpected page.")
    # Turn root-relative assets into project-site-relative URLs.
    page = re.sub(r'(["\'])/(assets/|css/|js/|lib/|favicon\.)', r'\1\2', page)
    # Never publish generated antiforgery tokens.
    page = re.sub(r'<input\b(?=[^>]*\bname=["\']__RequestVerificationToken["\'])[^>]*>', '', page, flags=re.I)
    # The generated static form never posts to the C# backend.
    page, n = re.subn(r'<form\b(?=[^>]*\bid="check-in-form")[^>]*>', '<form class="ticket-body" id="check-in-form" method="post" action="#">', page, count=1, flags=re.I)
    if n != 1: raise ValueError("Check-in form replacement failed")
    if feedback_url:
        u = urlsplit(feedback_url)
        if u.scheme != 'https' or u.hostname not in ('docs.google.com', 'forms.gle') or u.username or u.password or (u.hostname == 'docs.google.com' and not u.path.startswith('/forms/')):
            raise ValueError('Use a public HTTPS Google Forms responder link (docs.google.com/forms or forms.gle).')
        feedback = '<div class="pf-form"><div class="pf-address"><span>TO: FLIGHT N°001</span><span>EXTERNAL AIRMAIL</span></div><p>Open the feedback form to send a rating and a message to your host.</p><a class="pf-send" style="display:block;text-align:center;text-decoration:none" href="'+html.escape(feedback_url, quote=True)+'" target="_blank" rel="noopener noreferrer">OPEN FEEDBACK FORM ↗</a><small>Opens Google Forms. Responses are collected there, not by this static website.</small></div>'
    else:
        feedback = '<div class="pf-form"><div class="pf-address"><span>TO: FLIGHT N°001</span><span>AIRMAIL</span></div><p>Online feedback is not connected yet. Enjoy exploring the portfolio and games.</p></div>'
    page, n = re.subn(r'<form\b(?=[^>]*\bid="feedback-postcard")[^>]*>.*?</form>', lambda _:feedback, page, count=1, flags=re.I|re.S)
    if n != 1: raise ValueError('Feedback form replacement failed')
    page = page.replace("Your feedback is saved on this site's server for the host, not published. A nickname is enough. Please don't include private information.", "A nickname is enough. Please don't include private information. Feedback is handled separately from this static website.")
    if '__RequestVerificationToken' in page or 'asp-page-handler=' in page or '@await Html.PartialAsync' in page:
        raise ValueError('Expected rendered, token-free HTML.')
    return page

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--url', default='http://127.0.0.1:5080/')
    parser.add_argument('--output', default='pages-output')
    args = parser.parse_args()
    root = Path(__file__).resolve().parents[1]
    wwwroot = root/'UBOD_PROFILE.CSHTML'/'wwwroot'
    output = Path(args.output).resolve()
    # Require a fresh directory so accidental stale/private files cannot be published.
    if output.exists(): raise SystemExit('Choose a new output folder or remove the previous generated pages-output folder first.')
    with urlopen(args.url, timeout=20) as response:
        page = response.read().decode('utf-8')
    page = transform(page, os.getenv('FEEDBACK_FORM_URL', '').strip())
    output.mkdir(parents=True)
    for directory in ('assets','css','js','lib'):
        src = wwwroot/directory
        if src.exists(): shutil.copytree(src, output/directory)
    for name in ('favicon.svg','favicon.ico'):
        shutil.copy2(wwwroot/name, output/name)
    (output/'js'/'passenger-forms.js').write_text(STATIC_JS, encoding='utf-8')
    terminal = output/'js'/'terminal.js'
    terminal.write_text(terminal.read_text(encoding='utf-8').replace('VERIFYING WITH TERMINAL SERVER...', 'PREPARING BOARDING PASS...'), encoding='utf-8')
    (output/'css'/'operations.css').unlink(missing_ok=True)
    (output/'index.html').write_text(page, encoding='utf-8')
    (output/'.nojekyll').touch()
    print(f'Exported static portfolio to {output}; server/dashboard not published.')

if __name__ == '__main__': main()
