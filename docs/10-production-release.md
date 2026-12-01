# Production release (Tomcat)

The repository root is the **staging** build: Netlify serves it as-is, and every page is `noindex`.

Production is built into a separate folder.

## 1. Build

```bash
npm install
npm run build:production
```

This writes `dist-production/`, which contains:

- only the files the live site serves (no build scripts, client source copies or docs);
- production indexing: pages `index, follow`, thanks and 404 pages `noindex`, and the Tomcat `X-Robots-Tag` header off;
- minified CSS and JS, with `?v=` versions recomputed;
- `.br` and `.gz` copies of HTML, CSS, JS, SVG, XML and TXT.

## 2. Deploy

Keep a copy of the current production webapp as the rollback version. Then upload the **whole** `dist-production/` folder as the webapp root, including `WEB-INF/`, and restart or reload the webapp.

`WEB-INF/web.xml` turns on the following:

| Feature | Behaviour |
|---|---|
| `LegacyUrlRedirectFilter` | `http://` and non-www requests (pages and assets) get one 301 to `https://www.specialized-med.com` with the same path and query. Legacy paths such as `/holter-monitoring-services/`, `/long-term-holter-monitoring/`, `/mobile-cardiac-telemetry-mct/`, `/post-tavr-cardiac-monitoring/` and the old `.jsp` pages go straight to their `.html` page. `localhost` and IP-address requests are never redirected. |
| `HtmlCacheFilter` | Sets cache headers, and sends `Strict-Transport-Security: max-age=31536000` on HTTPS responses only. Add `includeSubDomains` only after every subdomain is verified on HTTPS. |
| DefaultServlet `precompressed` | Serves the `.br` or `.gz` copies with `Content-Encoding` and `Vary: Accept-Encoding`. |

If TLS is terminated by a proxy in front of Tomcat, the proxy must send `X-Forwarded-Proto: https`; otherwise the HTTP-to-HTTPS redirect would loop.

If the server already has its own `WEB-INF/web.xml`, merge in our `<filter>`, `<filter-mapping>` and `default` `<servlet>` blocks instead of replacing the file.

`/index.jsp` redirects to the homepage. Remove that line in `LegacyUrlRedirectFilter.java` if records show it was not the old homepage, then run `npm run build:tomcat-filter`.

## 3. Verify on the live host

Run these commands with any proxy variables unset.

Each of these should return a single 301 to `https://www.specialized-med.com/`:

```bash
curl -sI http://specialized-med.com/
```

```bash
curl -sI http://www.specialized-med.com/
```

```bash
curl -sI https://specialized-med.com/
```

This should return a 301 to `/holter-monitoring-services.html`:

```bash
curl -sI https://www.specialized-med.com/holter-monitoring-services/
```

This should return 200 with `content-encoding: br`, `strict-transport-security`, and no `x-robots-tag`:

```bash
curl -sI -H "Accept-Encoding: br, gzip" https://www.specialized-med.com/
```

This should return `content-encoding: br`:

```bash
curl -sI -H "Accept-Encoding: br, gzip" https://www.specialized-med.com/css/home.css
```

Then complete the browser checks:

- Open the homepage, menu, a FAQ and one landing-page form.
- Send one labelled test inquiry with synthetic details.
- Run the Schema validator on the homepage and the Rich Results Test on the MCT page.
- Run PageSpeed Insights on mobile for the homepage, the MCT page and a Holter page.
