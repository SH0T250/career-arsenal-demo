# Career Arsenal

Austin Jones's custom interface for a job-search workflow, with an opening tour and an interactive sample dashboard. Profiles, parameters and scoring were already part of the underlying system.

Bring your own AI agent to run the full system. Austin uses Claude Code Desktop; users can choose their preferred separate agent. The dashboard has no built-in AI agent. This public browser demo needs no agent or sign-in.

- [Showcase and guided tour](https://sh0t250.github.io/career-arsenal-demo/)
- [Interactive sample demo](https://sh0t250.github.io/career-arsenal-demo/demo/?theme=warroom)
- [Interactive system map](https://sh0t250.github.io/career-arsenal-demo/architecture.html)

The interactive demo uses fictional identities, preferences, documents and scores, with sample historical activity. Apply role, location and compensation preferences to recalculate fit scores with transparent browser rules and inspect the point breakdown. Move sample jobs through the pipeline, review inbox opportunities, add interviews to the local calendar and preview role-specific résumé/CV, cover letter and interview prep examples. Accept the fictional Gmail invite to create one linked sample calendar event and automatically open its prep packet. This simulates the connected workflow without accessing real accounts. Status changes update the sample overview. Edits and presets stay in the current browser tab; reset the demo session to restore the starting sample.

The full configured workflow supports job-description-specific, ATS-formatted résumé/CV and cover letter generation from verified candidate experience. Connected Gmail and Google Calendar workflows can check replies, log confirmed interviews and create calendar reminders. Interview preparation starts on request and can combine employer and interviewer research, public reviews, interview questions, answer outlines and a day-of plan. Employer feeds include Greenhouse, Lever and Workday; research tools include Firecrawl and Agent Reach. Availability depends on the configured integrations and accessible sources.

The public demo performs no live AI evaluation, external research, sending, scanning or agent connection. It does not connect to Gmail, Google Calendar, private documents or the owner's application records. Its document and prep previews are fictional examples generated locally in the browser.

This site uses static files and needs no backend service. To run locally, serve this directory with `python -m http.server 8844 --bind 127.0.0.1` and open `http://127.0.0.1:8844/`.

## SEO and the custom domain

`index.html` carries the title, description, canonical URL, Open Graph and Twitter tags, and JSON-LD (Organization, WebSite, SoftwareApplication, FAQPage). `robots.txt` and `sitemap.xml` sit at the site root. The FAQPage schema copies the visible FAQ: after editing the FAQ, run `node tools/update-faq-schema.mjs`.

Every absolute URL currently points at `https://sh0t250.github.io/career-arsenal-demo/`. While the site lives there, `robots.txt` has no effect: crawlers only read `/robots.txt` at the host root. Submit `sitemap.xml` directly in Google Search Console instead, using a URL-prefix property for the github.io address.

After buying the domain, follow GitHub's order (Pages first, DNS second), which prevents a domain takeover:

1. Verify `your-domain.com` in your GitHub account settings (Pages, then Verified domains).
2. In this repository's Pages settings, enter `your-domain.com` as the custom domain and save. GitHub commits the `CNAME` file. Don't add it by hand before this step.
3. At the registrar, point DNS at GitHub Pages: A/AAAA records for the apex and a `www` CNAME to `sh0t250.github.io`.
4. Turn on Enforce HTTPS once GitHub offers it (it can take up to a day after DNS resolves).
5. Switch the absolute URLs: `grep -rl "sh0t250.github.io/career-arsenal-demo/" --include=*.html --include=*.xml --include=*.txt . | xargs sed -i 's#https://sh0t250.github.io/career-arsenal-demo/#https://your-domain.com/#g'`
6. Submit `https://your-domain.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools. `robots.txt` now sits at the host root and starts working.

The open-source license is included in LICENSE.txt. Font licenses are included with the font files. The interactive map was created with Floorplan.
