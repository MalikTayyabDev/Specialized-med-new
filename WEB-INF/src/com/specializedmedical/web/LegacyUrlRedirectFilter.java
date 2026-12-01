package com.specializedmedical.web;

import javax.servlet.*;
import javax.servlet.http.*;
import java.io.IOException;
import java.util.Collections;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

/**
 * Permanent (301) redirects from former published addresses to the current
 * .html pages on Tomcat 9, which does not read .htaccess.
 *
 * Covers the legacy .jsp pages and the trailing-slash / extensionless forms
 * of every page (these were listed in the old sitemap and may still be
 * bookmarked or linked). Matching ignores case. The query string, such as
 * campaign tags, is kept. Each redirect is a single hop to the final page.
 *
 * Optional init-param "canonicalOrigin" (e.g. https://www.specialized-med.com)
 * makes every redirect target that origin; without it the request's own
 * scheme and host are used.
 *
 * Optional init-param "enforceCanonicalOrigin" (true/false, needs
 * canonicalOrigin): any request whose scheme or host differs from the
 * canonical origin (http://, non-www) is sent there with one 301, keeping the
 * path and query string. This covers pages and assets alike. A legacy path is
 * resolved in the same hop (http://specialized-med.com/faq/ goes straight to
 * https://www.specialized-med.com/faq.html). Requests to localhost or an IP
 * address are never redirected, so local testing keeps working. Behind a
 * proxy that terminates TLS, the X-Forwarded-Proto header is honoured.
 */
public class LegacyUrlRedirectFilter implements Filter {

    private static final String[] PAGES = {
        "about", "services", "services/equipment", "faq", "contact", "clinical-stories",
        "privacy", "thanks",
        "mobile-cardiac-telemetry-mct", "post-tavr-cardiac-monitoring",
        "holter-monitoring-services", "long-term-holter-monitoring",
        "extended-holter-monitoring-8-14-days",
        "cardiac-event-monitoring", "live-ecg-monitoring", "s-patch-cardiac-monitoring-system",
        "cardiac-monitoring-services", "ambulatory-cardiac-monitoring",
        "cardiology-practice-cardiac-monitoring",
    };

    static final Map<String, String> REDIRECTS;

    static {
        Map<String, String> m = new HashMap<>();
        m.put("/index.html", "/");
        m.put("/index.jsp", "/");
        m.put("/about.jsp", "/about.html");
        m.put("/services.jsp", "/services.html");
        m.put("/faq.jsp", "/faq.html");
        m.put("/contact.jsp", "/contact.html");
        for (String page : PAGES) {
            m.put("/" + page, "/" + page + ".html");
            m.put("/" + page + "/", "/" + page + ".html");
        }
        REDIRECTS = Collections.unmodifiableMap(m);
    }

    private String canonicalOrigin;
    private boolean enforceCanonicalOrigin;
    private String canonicalScheme;
    private String canonicalHost;

    @Override
    public void init(FilterConfig filterConfig) {
        String origin = filterConfig.getInitParameter("canonicalOrigin");
        if (origin != null && !origin.trim().isEmpty()) {
            canonicalOrigin = origin.trim().replaceAll("/+$", "");
            int sep = canonicalOrigin.indexOf("://");
            if (sep > 0) {
                canonicalScheme = canonicalOrigin.substring(0, sep).toLowerCase(Locale.ROOT);
                canonicalHost = canonicalOrigin.substring(sep + 3).toLowerCase(Locale.ROOT);
            }
        }
        enforceCanonicalOrigin = canonicalHost != null
            && "true".equalsIgnoreCase(String.valueOf(filterConfig.getInitParameter("enforceCanonicalOrigin")).trim());
    }

    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
            throws IOException, ServletException {

        HttpServletRequest req = (HttpServletRequest) request;
        HttpServletResponse res = (HttpServletResponse) response;

        String path = req.getRequestURI().substring(req.getContextPath().length());
        String target = REDIRECTS.get(path.toLowerCase(Locale.ROOT));
        boolean wrongOrigin = enforceCanonicalOrigin && !isCanonical(req);

        if (target == null && !wrongOrigin) {
            chain.doFilter(request, response);
            return;
        }
        if (target == null) {
            // Same path on the canonical origin (pages, assets and missing paths,
            // which then return 404 there).
            target = path.isEmpty() ? "/" : path;
        }

        String origin = canonicalOrigin != null ? canonicalOrigin : requestOrigin(req);
        String location = origin + req.getContextPath() + target;
        String query = req.getQueryString();
        if (query != null && !query.isEmpty()) {
            location += "?" + query;
        }

        res.setStatus(HttpServletResponse.SC_MOVED_PERMANENTLY);
        res.setHeader("Location", location);
        res.setHeader("Cache-Control", "public, max-age=86400");
        res.setContentLength(0);
    }

    private boolean isCanonical(HttpServletRequest req) {
        String host = String.valueOf(req.getServerName()).toLowerCase(Locale.ROOT);
        if (isLocalOrIp(host)) {
            return true;
        }
        String scheme = req.getScheme();
        String forwarded = req.getHeader("X-Forwarded-Proto");
        if (forwarded != null && !forwarded.trim().isEmpty()) {
            scheme = forwarded.split(",")[0].trim();
        }
        return host.equals(canonicalHost) && canonicalScheme.equalsIgnoreCase(scheme);
    }

    static boolean isLocalOrIp(String host) {
        return host.equals("localhost")
            || host.endsWith(".localhost")
            || host.matches("[0-9.]+")
            || host.contains(":")          // IPv6 literal
            || host.startsWith("[");
    }

    private static String requestOrigin(HttpServletRequest req) {
        String scheme = req.getScheme();
        int port = req.getServerPort();
        boolean defaultPort = ("http".equals(scheme) && port == 80) || ("https".equals(scheme) && port == 443);
        return scheme + "://" + req.getServerName() + (defaultPort ? "" : ":" + port);
    }

    @Override
    public void destroy() {
    }
}
