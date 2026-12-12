import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import {
  aboutPage,
  audienceQuotes,
  choirFacts,
  concerts,
  conductorPage,
  futureProjects,
  homePage,
  joinFaq,
  joinPage,
  proofCards,
  recruitment,
  site,
  socialMedia,
} from "./site-data.mjs";
import {
  composerSortNames,
  nonComposers,
  repertoirePage,
  repertoireYears,
} from "./repertoire-data.mjs";
import {
  formatVoicesWanted,
  getConcertPerformances,
  joinSwedishList,
} from "./editorial-utils.mjs";

const rootDir = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const publicDir = path.join(rootDir, "public");
const assetVersion = "20261207-background-seam";

const imageVariantWidths = [500, 800, 1080, 1200, 1600, 2000, 2600, 3200];
const knownImageWidths = {
  [site.choirImage]: 2000,
  [site.choirPerformanceImage]: 2000,
  [site.conductorImage]: 1280,
  "/assets/imported/concerts/palmeri-bandoneon.jpg": 2000,
  "/assets/imported/concerts/toner-fran-buenos-aires-misa-tango.jpg": 1951,
  "/assets/imported/concerts/hamburg-kreuzkirche.jpg": 1800,
  "/assets/imported/concerts/hogalid-exterior.jpg": 1800,
  "/assets/imported/concerts/bach-zelenka-hogalidskyrkan.jpg": 2000,
  "/assets/imported/kammarkoren-hogalid-herrar-2026.jpg": 1440,
  "/assets/imported/concerts/monteverdi-portrait.jpg": 520,
  "/assets/imported/concerts/hogalidskyrkan-vinter.jpg": 2000,
  "/assets/imported/concerts/mariavesper-madonna.jpg": 2000,
  "/assets/external/cdn.prod.website-files.com/66138d74ede779973813c4af/673f3e4497ad5ca1eb93445e_bach-juloratoriet.jpg":
    1826,
};

// SITE_BUILD_DATE lets you preview the site as it will look on a given date,
// e.g. SITE_BUILD_DATE=2027-01-10 npm run build-site
const now = process.env.SITE_BUILD_DATE ? new Date(process.env.SITE_BUILD_DATE) : new Date();

if (Number.isNaN(now.getTime())) {
  throw new Error(`Ogiltigt SITE_BUILD_DATE: ${process.env.SITE_BUILD_DATE}`);
}

const upcomingConcerts = concerts
  .filter((concert) => new Date(concert.start) >= now && concert.slug)
  .sort((a, b) => new Date(a.start) - new Date(b.start));
const pastConcerts = concerts
  .filter((concert) => new Date(concert.start) < now || !concert.slug)
  .sort((a, b) => new Date(b.start) - new Date(a.start));
// May be undefined between seasons; pages then show `homePage.nextConcertPanel.empty`.
const nextConcert = upcomingConcerts[0];
const emptyConcertCopy = homePage.nextConcertPanel.empty;

if (!nextConcert) {
  console.warn("Ingen kommande konsert hittades i site-data.mjs – sajten visar att nya konserter publiceras snart.");
}

// Prioritize our local audience without changing the chronological concert list.
const nextHomeConcert = upcomingConcerts.find(
  (concert) => concert.venue === "Högalidskyrkan"
);
const featuredConcert = nextHomeConcert || nextConcert;
const featuredConcertLabel = nextHomeConcert
  ? "Nästa konsert i Högalid"
  : homePage.nextConcertPanel.eyebrow;

function hasConcertDetailPage(concert) {
  return Boolean(
    concert.slug &&
      concert.heroImage &&
      concert.socialImage &&
      concert.description?.length &&
      concert.program?.length &&
      concert.performers?.length
  );
}

const detailedConcerts = concerts.filter((concert) => hasConcertDetailPage(concert));

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function googleMapsSearchUrl(query) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

function concertMapQuery(concert) {
  return [concert.venue, concert.address].filter(Boolean).join(", ");
}

function renderMapLink(label, query = label, location = "unknown") {
  return `<a class="inline-map-link" href="${googleMapsSearchUrl(
    query
  )}" target="_blank" rel="noopener noreferrer" data-track="open_map" data-track-location="${escapeHtml(
    location
  )}">${escapeHtml(label)}</a>`;
}

function renderTextWithAddressLink(text, concert, location = "unknown") {
  // <wbr> lets the long email address wrap after "@" instead of overflowing.
  const body = escapeHtml(text).replaceAll(
    site.email,
    `<a class="inline-map-link" href="mailto:${site.email}">${site.email.replace("@", "@<wbr>")}</a>`
  );

  if (!concert.address) {
    return body;
  }

  const escapedAddress = escapeHtml(concert.address);
  return body.replaceAll(
    escapedAddress,
    renderMapLink(concert.address, concertMapQuery(concert), location)
  );
}

function formatDateTime(value) {
  return new Intl.DateTimeFormat("sv-SE", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Europe/Stockholm",
  })
    .format(new Date(value))
    .replace("kl. ", "kl ");
}

function formatDate(value) {
  return new Intl.DateTimeFormat("sv-SE", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Stockholm",
  }).format(new Date(value));
}

function formatShortDateTime(value) {
  return `${formatDate(value)} kl ${new Intl.DateTimeFormat("sv-SE", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Stockholm",
  })
    .format(new Date(value))
    .replace(":", ".")}`;
}

function formatTime(value) {
  return new Intl.DateTimeFormat("sv-SE", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Stockholm",
  }).format(new Date(value));
}

// Performances of one concert share a day, so list only the extra start times.
function formatConcertDateTime(concert) {
  const performances = getConcertPerformances(concert);

  if (performances.length === 1) {
    return formatDateTime(performances[0].start);
  }

  const date = new Intl.DateTimeFormat("sv-SE", {
    dateStyle: "full",
    timeZone: "Europe/Stockholm",
  }).format(new Date(performances[0].start));

  return `${date} kl ${joinSwedishList(
    performances.map((performance) => formatTime(performance.start))
  )}`;
}

function formatConcertShortDateTime(concert) {
  const performances = getConcertPerformances(concert);

  if (performances.length === 1) {
    return formatShortDateTime(performances[0].start);
  }

  return `${formatDate(performances[0].start)} kl ${joinSwedishList(
    performances.map((performance) => formatTime(performance.start).replace(":", "."))
  )}`;
}

function absoluteUrl(urlPath) {
  return new URL(urlPath, site.baseUrl).toString();
}

function localAssetPath(urlPath) {
  return path.join(publicDir, urlPath.replace(/^\//, ""));
}

function getImageCandidates(src) {
  if (!src || /^https?:\/\//.test(src)) {
    return [];
  }

  const ext = path.extname(src);
  const stem = src.slice(0, -ext.length);
  const candidates = [];
  const originalWidth = knownImageWidths[src] || Infinity;

  for (const width of imageVariantWidths) {
    if (width > originalWidth) {
      continue;
    }

    for (const variantPath of [`${stem}-p-${width}${ext}`, `${stem}-${width}${ext}`]) {
      if (existsSync(localAssetPath(variantPath))) {
        candidates.push({ src: variantPath, width });
        break;
      }
    }
  }

  if (knownImageWidths[src]) {
    candidates.push({ src, width: knownImageWidths[src] });
  }

  return candidates
    .sort((a, b) => a.width - b.width)
    .filter((candidate, index, array) => index === array.findIndex((item) => item.src === candidate.src));
}

function buildImageAttrs({ src, sizes }) {
  const candidates = getImageCandidates(src);
  if (!candidates.length) {
    return "";
  }

  const srcset = candidates.map((candidate) => `${candidate.src} ${candidate.width}w`).join(", ");
  return ` srcset="${srcset}"${sizes ? ` sizes="${sizes}"` : ""}`;
}

function renderImage({
  src,
  alt,
  className,
  sizes,
  eager = false,
  position,
}) {
  // `position` sets CSS object-position for images cropped with object-fit: cover.
  const style = position ? ` style="object-position: ${escapeHtml(position)}"` : "";
  return `<img src="${src}" alt="${escapeHtml(alt)}" class="${className}"${style}${buildImageAttrs({
    src,
    sizes,
  })} loading="${eager ? "eager" : "lazy"}" decoding="${eager ? "sync" : "async"}"${
    eager ? ' fetchpriority="high"' : ""
  }/>`;
}

function concertPosterPath(concert) {
  return concert.slug ? `/affischer/${concert.slug}.pdf` : "";
}

function hasPoster(concert) {
  return Boolean(concert.slug && existsSync(localAssetPath(concertPosterPath(concert))));
}

function navLink(label, href, currentPath) {
  const isCurrent = href === currentPath;
  return `<a href="${href}"${
    isCurrent ? ' aria-current="page"' : ""
  } class="navigation-item w-nav-link${isCurrent ? " w--current" : ""}">${label}</a>`;
}

function renderNavigation(currentPath) {
  return `<div data-collapse="medium" data-animation="default" data-duration="400" data-easing="ease" data-easing2="ease" role="banner" class="navigation w-nav">
  <div class="navigation-wrap">
    <div class="menu">
      <a href="/" class="logo-link w-nav-brand${currentPath === "/" ? " w--current" : ""}"${
        currentPath === "/" ? ' aria-current="page"' : ""
      }>
        <img src="${site.logo}" width="Auto" height="70" alt="Kammarkören Högalid" class="logo-image"/>
      </a>
      <nav role="navigation" class="navigation-items w-nav-menu">
        ${
          featuredConcert
            ? navLink(featuredConcertLabel, `/konserter/${featuredConcert.slug}/`, currentPath)
            : ""
        }
        ${navLink("Konserter", "/konserter/", currentPath)}
        ${navLink("Sjung med oss", "/sjung-med-oss/", currentPath)}
        ${navLink("Om kören", "/om-oss/", currentPath)}
        ${navLink("Dirigenten", "/dirigenten/", currentPath)}
      </nav>
      <button type="button" class="menu-button w-nav-button" aria-label="Öppna meny">
        <span class="menu-button-lines" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
        </span>
      </button>
    </div>
  </div>
</div>`;
}

function renderFooter() {
  return `<footer class="site-footer">
  <div class="site-container footer-grid">
    <div>
      <p class="footer-heading">${site.name}</p>
      <p class="footer-copy">${site.shortDescription}</p>
    </div>
    <div>
      <p class="footer-heading">Följ oss</p>
      <p class="footer-copy"><a href="${site.facebook}" target="_blank" rel="noreferrer">Facebook</a> · <a href="${site.instagram}" target="_blank" rel="noreferrer">Instagram</a></p>
    </div>
    <div>
      <p class="footer-heading">Kontakt</p>
      <p class="footer-copy"><a href="mailto:${site.email}">${site.email}</a></p>
    </div>
  </div>
</footer>`;
}

function renderHead({
  pageTitle,
  description,
  urlPath,
  image = site.choirImageSocial,
  ogTitle = pageTitle,
  ogDescription = description,
  jsonLd,
  preloadImage,
}) {
  const canonical = absoluteUrl(urlPath);
  const preloadImageAttrs = preloadImage?.src
    ? buildImageAttrs({
        src: preloadImage.src,
        sizes: preloadImage.sizes,
      })
    : "";
  return `<meta charset="utf-8"/>
<title>${escapeHtml(pageTitle)}</title>
<meta content="${escapeHtml(description)}" name="description"/>
<meta content="width=device-width, initial-scale=1" name="viewport"/>
<meta content="${site.googleVerification}" name="google-site-verification"/>
<link rel="canonical" href="${canonical}"/>
<meta property="og:title" content="${escapeHtml(ogTitle)}"/>
<meta property="og:description" content="${escapeHtml(ogDescription)}"/>
<meta property="og:type" content="website"/>
<meta property="og:url" content="${canonical}"/>
<meta property="og:image" content="${absoluteUrl(image)}"/>
<meta property="twitter:title" content="${escapeHtml(ogTitle)}"/>
<meta property="twitter:description" content="${escapeHtml(ogDescription)}"/>
<meta name="twitter:card" content="summary_large_image"/>
<meta name="twitter:image" content="${absoluteUrl(image)}"/>
${preloadImage?.src ? `<link rel="preload" as="image" href="${preloadImage.src}"${preloadImageAttrs}/>` : ""}
<link href="/assets/external/cdn.prod.website-files.com/66138d74ede779973813c4af/css/kammarkoren-hogalid.webflow.shared.32559a67a.min.css" rel="stylesheet" type="text/css"/>
<link href="/assets/app.css?v=${assetVersion}" rel="stylesheet" type="text/css"/>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@100..900&display=swap" rel="stylesheet"/>
<script type="text/javascript">!function(o,c){var n=c.documentElement,t=" w-mod-";n.className+=t+"js",("ontouchstart"in o||o.DocumentTouch&&c instanceof DocumentTouch)&&(n.className+=t+"touch")}(window,document);</script>
<link href="${site.favicon}" rel="icon" type="${site.faviconType || "image/x-icon"}"/>
<link href="${site.favicon}" rel="shortcut icon" type="${site.faviconType || "image/x-icon"}"/>
<link href="${site.appleTouchIcon}" rel="apple-touch-icon"/>
<script async="" src="https://www.googletagmanager.com/gtag/js?id=${site.gaId}"></script>
<script type="text/javascript">window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag("set","developer_id.dZGVlNj",true);gtag("js",new Date());gtag("config","${site.gaId}");</script>
${jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : ""}`;
}

function renderLayout({
  pageTitle,
  description,
  urlPath,
  currentPath,
  image,
  ogTitle,
  ogDescription,
  pageType,
  jsonLd,
  body,
  preloadImage,
}) {
  return `<!DOCTYPE html>
<html lang="sv">
<head>
${renderHead({
  pageTitle,
  description,
  urlPath,
  image,
  ogTitle,
  ogDescription,
  jsonLd,
  preloadImage,
})}
</head>
<body data-page-type="${pageType}">
${renderNavigation(currentPath)}
${body}
${renderFooter()}
<script src="/assets/site.js?v=${assetVersion}" defer></script>
</body>
</html>`;
}

function button({
  href,
  label,
  variant = "primary",
  track,
  location,
  newTab = false,
  download = false,
}) {
  return `<a href="${href}" class="cta-button cta-button--${variant}"${
    track ? ` data-track="${track}"` : ""
  }${location ? ` data-track-location="${location}"` : ""}${
    newTab ? ' target="_blank" rel="noreferrer"' : ""
  }${
    download ? ' download=""' : ""
  }>${label}</a>`;
}

function renderImageCredit(credit, className = "media-card-credit") {
  if (!credit) {
    return "";
  }

  return `<p class="${className}">Bild: ${escapeHtml(credit)}</p>`;
}

function performanceTicketUrl(concert, performance) {
  return performance?.ticketUrl || concert.ticketUrl;
}

function hasTicketLink(concert) {
  return getConcertPerformances(concert).some((performance) =>
    Boolean(performanceTicketUrl(concert, performance))
  );
}

// One "Köp biljett" per performance when each has its own ticket page.
function concertTicketButtons(concert, { location, indent = "" }) {
  const performances = getConcertPerformances(concert);
  const links =
    performances.length > 1 && performances.every((performance) => performance.ticketUrl)
      ? performances.map((performance) => ({
          href: performance.ticketUrl,
          label: `Köp biljett kl ${formatTime(performance.start)}`,
        }))
      : concert.ticketUrl
        ? [{ href: concert.ticketUrl, label: "Köp biljett" }]
        : [];

  return links
    .map((link) =>
      button({
        href: link.href,
        label: link.label,
        track: "buy_ticket",
        location,
        newTab: true,
      })
    )
    .join(`\n${indent}`);
}

function concertTicketOffer(concert, performance) {
  return {
    "@type": "Offer",
    url: performanceTicketUrl(concert, performance),
    ...(concert.ticketPrice ? { price: concert.ticketPrice } : {}),
    ...(concert.ticketCurrency
      ? { priceCurrency: concert.ticketCurrency }
      : {}),
    availability: "https://schema.org/InStock",
  };
}

function hasEventLink(concert) {
  return Boolean(concert.eventUrl);
}

function concertOrganizerJsonLd(concert) {
  if (concert.organizers?.length) {
    return concert.organizers.map((name) => ({
      "@type": "Organization",
      name,
      ...(name === site.name ? { url: site.baseUrl } : {}),
    }));
  }

  return {
    "@type": "Organization",
    name: site.name,
    url: site.baseUrl,
  };
}

function isFreeConcert(concert) {
  return /fri entr[eé]|gratis/i.test(concert.price ?? "");
}

// One MusicEvent per performance, shared by the home, concerts and detail pages.
function concertEventsJsonLd(concert) {
  return getConcertPerformances(concert).map((performance) => {
    const isPastPerformance = new Date(performance.start) < now;

    return {
      "@type": "MusicEvent",
      name: concert.title,
      startDate: performance.start,
      endDate: performance.end,
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: isPastPerformance
        ? "https://schema.org/EventCompleted"
        : "https://schema.org/EventScheduled",
      description: concert.summary,
      image: [absoluteUrl(concert.socialImage)],
      ...(hasConcertDetailPage(concert)
        ? { url: absoluteUrl(`/konserter/${concert.slug}/`) }
        : {}),
      location: {
        "@type": "Place",
        name: concert.venue,
        address: concert.address,
      },
      organizer: concertOrganizerJsonLd(concert),
      ...(hasEventLink(concert) ? { sameAs: [concert.eventUrl] } : {}),
      performer: concert.performers.map((performer) => ({
        "@type": "PerformingGroup",
        name: performer,
      })),
      ...(isFreeConcert(concert) ? { isAccessibleForFree: true } : {}),
      ...(!isPastPerformance && performanceTicketUrl(concert, performance)
        ? { offers: concertTicketOffer(concert, performance) }
        : {}),
    };
  });
}

function concertEventButtonLine(concert, location, indent = "            ") {
  if (!hasEventLink(concert)) {
    return "";
  }

  return `${indent}${button({
    href: concert.eventUrl,
    label: "Facebook-evenemang",
    track: "facebook_event",
    location,
    variant: "ghost",
    newTab: true,
  })}\n`;
}

function facebookPagePluginUrl(config) {
  const params = new URLSearchParams({
    href: config.url,
    tabs: config.tabs ?? "timeline",
    width: String(config.width || 500),
    height: String(config.height || 680),
    small_header: "false",
    adapt_container_width: "true",
    hide_cover: "false",
    show_facepile: "false",
  });

  return `https://www.facebook.com/plugins/page.php?${params.toString()}`;
}

function facebookVideoPluginUrl(video) {
  const params = new URLSearchParams({
    href: video.url,
    show_text: "false",
    width: String(video.width || 560),
  });

  return `https://www.facebook.com/plugins/video.php?${params.toString()}`;
}

function youtubeEmbedUrl(url) {
  const parsedUrl = new URL(url);
  const host = parsedUrl.hostname.replace(/^www\./, "");
  let videoId = "";

  if (host === "youtu.be") {
    videoId = parsedUrl.pathname.replace(/^\//, "");
  } else if (host === "youtube.com" || host === "youtube-nocookie.com") {
    if (parsedUrl.pathname.startsWith("/shorts/")) {
      videoId = parsedUrl.pathname.split("/")[2] || "";
    } else if (parsedUrl.pathname.startsWith("/embed/")) {
      videoId = parsedUrl.pathname.split("/")[2] || "";
    } else {
      videoId = parsedUrl.searchParams.get("v") || "";
    }
  }

  return videoId
    ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}`
    : "";
}

function renderSocialVideoEmbed(video, location = "home_social") {
  if (!video?.url) {
    return "";
  }

  if (video.embedUnavailable) {
    return `<a class="social-video-link-preview" href="${video.url}" target="_blank" rel="noreferrer" data-track="social_video" data-track-location="${escapeHtml(
      location
    )}">
      <span class="social-video-link-label">${escapeHtml(video.platformLabel || "Video")}</span>
      <span class="social-video-link-title">${escapeHtml(video.title)}</span>
      <span class="social-video-link-copy">Se klippet på Facebook</span>
    </a>`;
  }

  if (video.platform === "facebook") {
    return `<iframe class="social-video-iframe" title="${escapeHtml(
      video.title
    )}" src="${facebookVideoPluginUrl(video)}" width="${video.width || 560}" height="${
      video.height || 315
    }" style="border:none;overflow:hidden" scrolling="no" frameborder="0" allowfullscreen="true" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  }

  if (video.platform === "youtube") {
    const embedUrl = youtubeEmbedUrl(video.url);

    if (embedUrl) {
      return `<iframe class="social-video-iframe" title="${escapeHtml(
        video.title
      )}" src="${embedUrl}" width="560" height="315" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
    }
  }

  return `<a href="${video.url}" class="cta-button cta-button--secondary" target="_blank" rel="noreferrer" data-track="social_video" data-track-location="${escapeHtml(
    location
  )}">Öppna video</a>`;
}

function socialVideoModifier(video, className) {
  const modifiers = [];

  if (video.layout === "vertical") {
    modifiers.push(`${className}--vertical`);
  }

  if (video.layout === "link" || video.embedUnavailable) {
    modifiers.push(`${className}--link`);
  }

  return modifiers.map((modifier) => ` ${modifier}`).join("");
}

function socialVideoFrameStyle(video) {
  return video.aspectRatio ? ` style="aspect-ratio:${escapeHtml(video.aspectRatio)}"` : "";
}

function renderSocialVideoFrame(video, location) {
  return `<div class="social-video-frame${socialVideoModifier(
    video,
    "social-video-frame"
  )}"${socialVideoFrameStyle(video)}>
      ${renderSocialVideoEmbed(video, location)}
    </div>`;
}

function renderConcertSocialVideoSection(concert) {
  const video = concert.socialVideo;

  if (!video) {
    return "";
  }

  return `<section class="detail-section detail-section--social-video">
          ${renderSocialVideoFrame(video, "concert_detail_social")}
          <div class="social-video-body social-video-body--detail">
            <p class="social-panel-label">${escapeHtml(video.platformLabel || "Video")}</p>
            <h2>${escapeHtml(video.title)}</h2>
            ${video.description ? `<p>${escapeHtml(video.description)}</p>` : ""}
            <div class="section-actions">
              ${button({
                href: video.url,
                label: "Öppna på Facebook",
                track: "social_video",
                location: "concert_detail_social",
                variant: "secondary",
                newTab: true,
              })}
            </div>
          </div>
        </section>`;
}

function renderSocialSection() {
  const { facebookPage } = socialMedia;
  const { facebookCard, joinCard } = homePage.social;
  const joinCardImageCredit = (joinPage.image ? joinPage.imageCredit : site.choirImageCredit) || "";

  return `<section class="section-block social-section">
    <div class="site-container social-feed-layout">
      <div class="social-copy">
        <p class="eyebrow">${homePage.social.eyebrow}</p>
        <h2 class="section-title">${homePage.social.title}</h2>
        <p class="section-copy">${homePage.social.lead}</p>
      </div>
      <div class="social-card-grid">
        <article class="social-card social-card--facebook">
          <p class="social-panel-label">${facebookCard.label}</p>
          <div class="facebook-page-frame">
            <iframe class="facebook-page-embed" title="Kammarkören Högalid på Facebook" src="${facebookPagePluginUrl(
              facebookPage
            )}" width="${facebookPage.width}" height="${facebookPage.height}" style="border:none;overflow:hidden" scrolling="no" frameborder="0" allowfullscreen="true" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>
          </div>
          <p class="social-card-copy">${facebookCard.copy}</p>
          <div class="section-actions">
            ${button({
              href: facebookPage.fallbackUrl,
              label: "Följ på Facebook",
              track: "facebook_page",
              location: "home_social",
              variant: "secondary",
              newTab: true,
            })}
            ${button({
              href: site.instagram,
              label: "Följ på Instagram",
              track: "instagram_profile",
              location: "home_social",
              variant: "ghost",
              newTab: true,
            })}
          </div>
        </article>
        <article class="social-card social-card--join">
          ${renderImage({
            src: joinPage.image || site.choirImage,
            alt: joinPage.image ? joinPage.imageAlt : site.choirImageAlt,
            className: "social-card-image",
            sizes: "(max-width: 991px) 100vw, 560px",
          })}
          <div class="social-card-body">
            <p class="social-panel-label">${joinCard.label}</p>
            <h3 class="social-card-title">${
              recruitment.active ? recruitment.statusLabel : homePage.join.title
            }</h3>
            <p class="social-card-copy">${recruitment.active ? recruitment.shortPitch : joinPage.intro}</p>
            <div class="section-actions">
              ${button({
                href: "/sjung-med-oss/",
                label: "Sjung med oss",
                track: "join_choir",
                location: "home_social",
              })}
            </div>
            ${joinCardImageCredit ? `<p class="social-card-credit">${escapeHtml(joinCardImageCredit)}</p>` : ""}
          </div>
        </article>
      </div>
    </div>
  </section>`;
}

function concertAccessLine(concert, performance) {
  const ticketUrl = performanceTicketUrl(concert, performance);

  if (ticketUrl) {
    return `Biljetter: ${ticketUrl}`;
  }

  if (concert.price) {
    return `Entré: ${concert.price}`;
  }

  return "Biljettlänk publiceras på konsertsidan senare.";
}

function concertCalendarDetails(concert, performance) {
  const detailsUrl = absoluteUrl(
    concert.slug ? `/konserter/${concert.slug}/` : "/konserter/"
  );
  const ticketLine = concertAccessLine(concert, performance);
  const eventLine = hasEventLink(concert)
    ? `\nFacebook-evenemang: ${concert.eventUrl}`
    : "";

  return `${concert.summary}\n\n${ticketLine}${eventLine}\nMer info: ${detailsUrl}`;
}

function concertGoogleCalendarUrl(
  concert,
  performance = getConcertPerformances(concert)[0]
) {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: concert.title,
    dates: `${toGoogleDate(performance.start)}/${toGoogleDate(
      performance.end || performance.start
    )}`,
    location: `${concert.venue}, ${concert.address || ""}`.trim(),
    details: concertCalendarDetails(concert, performance),
    ctz: "Europe/Stockholm",
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function toGoogleDate(value) {
  const date = new Date(value);
  const pad = (number) => String(number).padStart(2, "0");
  return `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(
    date.getUTCDate()
  )}T${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}${pad(
    date.getUTCSeconds()
  )}Z`;
}

function renderPastConcertCard(concert) {
  const image = concert.image
    ? renderImage({
        src: concert.image,
        alt: concert.imageAlt || concert.title,
        className: "concert-card-image",
        sizes: "(max-width: 991px) 100vw, 46vw",
      })
    : "";
  const actions = [];

  if (hasConcertDetailPage(concert)) {
    actions.push(
      button({
        href: `/konserter/${concert.slug}/`,
        label: "Se program",
        variant: "secondary",
        track: "concert_archive_detail",
        location: "concert_archive",
      })
    );
  }

  if (concert.ticketUrl) {
    actions.push(
      button({
        href: concert.ticketUrl,
        label: "Se biljettlänk",
        variant: "ghost",
        track: "buy_ticket_archive",
        location: "concert_archive",
        newTab: true,
      })
    );
  }

  if (concert.socialVideo) {
    actions.push(
      button({
        href: concert.socialVideo.url,
        label: "Se klipp",
        variant: "ghost",
        track: "social_video",
        location: "concert_archive",
        newTab: true,
      })
    );
  }

  const actionMarkup = actions.length ? `\n    ${actions.join("\n    ")}` : "";

  return `<article class="concert-card concert-card--past">${image ? `\n  ${image}` : ""}
  <div class="concert-card-body">
    <p class="concert-card-kicker">Tidigare konsert</p>
    <h3 class="concert-card-title">${concert.title}</h3>
    <p class="concert-card-meta">${formatDate(concert.start)} · ${concert.venue}</p>
    <p class="concert-card-copy">${concert.summary}</p>${actionMarkup}
  </div>
</article>`;
}

function renderAudienceQuotesSection() {
  return `<section class="section-block audience-quotes-section">
    <div class="site-container">
      <div class="audience-quote-carousel" data-audience-quotes>
        <div class="audience-quote-frame">
        ${audienceQuotes
          .map(
            (item, index) => `<figure class="audience-quote-card${index === 0 ? " is-active" : ""}" data-audience-quote${
              index === 0 ? ' aria-hidden="false"' : ' hidden="" aria-hidden="true"'
            }>
          <blockquote>${escapeHtml(item.quote)}</blockquote>
          <figcaption>${escapeHtml(item.attribution)}</figcaption>
        </figure>`
          )
          .join("")}
        </div>
        <div class="audience-quote-controls" aria-label="Publikcitat">
          <button type="button" class="quote-nav-button" data-quote-prev aria-label="Visa föregående citat">&lsaquo;</button>
          <div class="audience-quote-dots" aria-label="Välj citat">
            ${audienceQuotes
              .map(
                (_item, index) => `<button type="button" class="audience-quote-dot" data-quote-dot data-quote-index="${index}" aria-label="Visa citat ${
                  index + 1
                }"${index === 0 ? ' aria-current="true"' : ""}></button>`
              )
              .join("")}
          </div>
          <button type="button" class="quote-nav-button" data-quote-next aria-label="Visa nästa citat">&rsaquo;</button>
        </div>
      </div>
    </div>
  </section>`;
}

function renderLunchTeaser(concert, location, indent = "            ") {
  const lunch = concert.lunch;
  if (!lunch || new Date(lunch.start) < now) {
    return "";
  }

  const lunchDate = new Intl.DateTimeFormat("sv-SE", {
    day: "numeric",
    month: "long",
    timeZone: "Europe/Stockholm",
  }).format(new Date(lunch.start));

  return `\n${indent}<p class="concert-lunch-teaser"><a href="/konserter/${escapeHtml(concert.slug)}/#lunch" data-track="concert_lunch" data-track-location="${escapeHtml(location)}">${escapeHtml(lunch.title)} ${lunchDate} – soppa och introduktion till musiken</a></p>`;
}

function renderConcertLunch(concert) {
  const lunch = concert.lunch;
  if (!lunch) {
    return "";
  }

  return `\n        <section class="detail-section concert-lunch" id="lunch" aria-labelledby="lunch-title">
          <h2 id="lunch-title">Inför konserten: ${escapeHtml(lunch.title)}</h2>
          <p class="concert-lunch-time"><time datetime="${escapeHtml(lunch.start)}">${formatDateTime(lunch.start)}</time></p>
          <p class="concert-lunch-note">${escapeHtml(lunch.concertNote)}</p>
          <p>${escapeHtml(lunch.description)}</p>
          <dl class="concert-lunch-details">
            <dt>Plats</dt><dd>${escapeHtml(lunch.venue)}</dd>
            <dt>Lunch</dt><dd>${escapeHtml(lunch.menu)}</dd>
            <dt>Pris</dt><dd>${escapeHtml(lunch.price)}</dd>
          </dl>
        </section>`;
}

function renderHomeConcertPanel() {
  return `<aside class="highlight-panel">
    <p class="highlight-panel-kicker">${featuredConcertLabel}</p>
    <h2 class="highlight-panel-title">${featuredConcert.title}</h2>
    <p class="highlight-panel-meta">${formatConcertDateTime(featuredConcert)} · ${featuredConcert.venue}</p>
    <p class="highlight-panel-copy">${
      hasTicketLink(featuredConcert)
        ? homePage.nextConcertPanel.withTicketTitle
        : homePage.nextConcertPanel.withoutTicketTitle
    } ${featuredConcert.teaser}</p>${renderLunchTeaser(featuredConcert, "home_panel", "          ")}
    <div class="highlight-panel-actions">
      ${
        hasTicketLink(featuredConcert)
          ? concertTicketButtons(featuredConcert, {
              location: "home_panel",
              indent: "            ",
            })
          : button({
              href: `/konserter/${featuredConcert.slug}/`,
              label: "Se konsertinfo",
              variant: "secondary",
              location: "home_panel",
            })
      }
      ${button({
        href: `/kalender/${featuredConcert.slug}.ics`,
        label: "Spara i kalendern",
        variant: "ghost",
        track: "add_to_calendar",
        location: "home_panel",
      })}
      ${
        hasEventLink(featuredConcert)
          ? button({
              href: featuredConcert.eventUrl,
              label: "Facebook-evenemang",
              variant: "ghost",
              track: "facebook_event",
              location: "home_panel",
              newTab: true,
            })
          : ""
      }
    </div>
  </aside>`;
}

// Between seasons, invite visitors to follow the choir instead of showing a past concert.
// `panel` is "highlight-panel" or "calendar-panel"; both share the same child class names.
function renderNoUpcomingConcertPanel({
  panel = "highlight-panel",
  location = "home_panel",
  tag = "aside",
  showKicker = true,
} = {}) {
  return `<${tag} class="${panel}">${
    showKicker ? `\n  <p class="${panel}-kicker">${escapeHtml(emptyConcertCopy.eyebrow)}</p>` : ""
  }
  <h2 class="${panel}-title">${escapeHtml(emptyConcertCopy.title)}</h2>
  <p class="${panel}-copy">${escapeHtml(emptyConcertCopy.copy)}</p>
  <div class="${panel}-actions">
    ${button({
      href: site.facebook,
      label: "Följ oss på Facebook",
      variant: "secondary",
      track: "social_follow",
      location,
      newTab: true,
    })}
    ${button({
      href: "webcal://www.kammarkorenhogalid.se/kalender/kammarkoren-hogalid.ics",
      label: "Prenumerera på kalendern",
      variant: "ghost",
      track: "add_to_calendar_feed",
      location,
    })}
  </div>
</${tag}>`;
}

function renderHomePage() {
  const latestPastConcert = pastConcerts[0];
  const featuredProject = futureProjects[0];
  const homeHeroImage = site.choirImage;
  const homeHeroImageAlt = site.choirImageAlt;
  const homeHeroImageCredit = site.choirImageCredit || "";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MusicGroup",
    name: site.name,
    description: site.description,
    email: site.email,
    url: site.baseUrl,
    image: absoluteUrl(site.choirImageSocial),
    sameAs: [site.facebook, site.instagram],
    ...(upcomingConcerts.length
      ? { event: upcomingConcerts.flatMap((concert) => concertEventsJsonLd(concert)) }
      : {}),
  };

  const body = `<main>
  <section class="hero hero--home">
    <div class="site-container hero-grid hero-grid--home">
      <div class="hero-copy">
        ${homePage.hero.eyebrow ? `<p class="eyebrow">${homePage.hero.eyebrow}</p>` : ""}
        <h1 class="hero-title">${homePage.hero.title}</h1>
        <p class="hero-lead">${homePage.hero.lead}</p>
        <div class="hero-actions">
          ${button({
            href: featuredConcert ? `/konserter/${featuredConcert.slug}/` : "/konserter/",
            label: featuredConcert
              ? nextHomeConcert
                ? "Se nästa konsert i Högalid"
                : "Se nästa konsert"
              : "Se konserter",
            location: "home_hero",
          })}
          ${button({
            href: "/sjung-med-oss/",
            label: "Sjung med oss",
            variant: "secondary",
            track: "join_choir",
            location: "home_hero",
          })}
          ${button({
            href: "/om-oss/",
            label: "Om kören",
            variant: "ghost",
          })}
        </div>
        <ul class="inline-list">
          ${homePage.hero.highlights.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
      <div class="hero-media">
        ${renderImage({
          src: homeHeroImage,
          alt: homeHeroImageAlt,
          className: "hero-image",
          sizes: "(max-width: 991px) 100vw, 44vw",
          eager: true,
        })}
        ${featuredConcert ? renderHomeConcertPanel() : renderNoUpcomingConcertPanel()}
        ${homeHeroImageCredit ? `<p class="hero-media-credit">${escapeHtml(homeHeroImageCredit)}</p>` : ""}
      </div>
    </div>
  </section>
  <section class="section-block">
    <div class="site-container section-grid">
      <div>
        <p class="eyebrow">${homePage.about.eyebrow}</p>
        <h2 class="section-title">${homePage.about.title}</h2>
        <p class="section-copy">${aboutPage.intro}</p>
        <p class="section-copy">${aboutPage.paragraphs[0]}</p>
        <div class="section-actions">
          ${button({ href: "/om-oss/", label: "Läs mer om kören", variant: "secondary" })}
          ${button({
            href: "/repertoar/",
            label: "Se vad vi har sjungit",
            variant: "ghost",
            track: "repertoire",
            location: "home_about",
          })}
        </div>
      </div>
      <aside class="info-panel">
        <h3>Fakta om kören</h3>
        <ul class="bullet-list">
          ${choirFacts
            .map((fact) => `<li><strong>${fact.value}</strong> ${fact.label}</li>`)
            .join("")}
        </ul>
      </aside>
    </div>
  </section>
  ${renderAudienceQuotesSection()}
  ${renderSocialSection()}
  <section class="section-block section-block--muted">
    <div class="site-container section-grid">
      <div>
        <p class="eyebrow">${homePage.join.eyebrow}</p>
        <h2 class="section-title">${homePage.join.title}</h2>
        <p class="section-copy">${joinPage.intro}</p>
        <p class="section-copy">${joinPage.paragraphs[0]}</p>
        <div class="section-actions">
          ${button({
            href: "/sjung-med-oss/",
            label: "Läs om provsjungning",
            track: "join_choir",
            location: "home_join",
            variant: "secondary",
          })}
          ${button({
            href: joinPage.formUrl,
            label: "Skicka intresseanmälan",
            track: "join_choir",
            location: "home_join",
            newTab: true,
          })}
        </div>
      </div>
      <div class="info-panel">
        <h3>Detta gäller</h3>
        <ul class="bullet-list">
          ${joinPage.practicals.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
    </div>
  </section>
  <section class="section-block">
    <div class="site-container section-grid section-grid--reverse">
      <div class="media-card media-card--portrait">
        ${renderImage({
          src: site.conductorImage,
          alt: site.conductorImageAlt,
          className: "media-card-image",
          sizes: "(max-width: 991px) 100vw, 44vw",
        })}
      </div>
      <div>
        <p class="eyebrow">${homePage.conductor.eyebrow}</p>
        <h2 class="section-title">${homePage.conductor.title}</h2>
        <p class="section-copy">${conductorPage.intro}</p>
        <p class="section-copy">${conductorPage.paragraphs[0]}</p>
        <div class="section-actions">
          ${button({ href: "/dirigenten/", label: "Läs mer om Benedikt", variant: "secondary" })}
        </div>
      </div>
    </div>
  </section>
  <section class="section-block section-block--muted">
    <div class="site-container">
      <div class="section-heading">
        <p class="eyebrow">${homePage.archive.eyebrow}</p>
        <h2 class="section-title">${homePage.archive.title}</h2>
        <p class="section-copy">${homePage.archive.lead}</p>
      </div>
      <div class="section-grid home-story-grid">
        ${latestPastConcert ? renderPastConcertCard(latestPastConcert) : ""}
        <aside class="info-panel home-project-panel">
          <p class="eyebrow">Kommande projekt</p>
          <h3>${featuredProject.title}</h3>
          <p class="section-copy">${featuredProject.summary}</p>
          <ul class="bullet-list">
            ${featuredProject.bullets.map((item) => `<li>${item}</li>`).join("")}
          </ul>
          <div class="section-actions">
            ${button({ href: "/konserter/", label: "Se alla konserter", variant: "secondary" })}
          </div>
        </aside>
      </div>
    </div>
  </section>
</main>`;

  return renderLayout({
    pageTitle: `${site.name} | Konserter, körliv och provsjungning`,
    description:
      "Upptäck nästa konsert, lär känna Kammarkören Högalid och se hur du kan sjunga med oss i Högalid.",
    urlPath: "/",
    currentPath: "/",
    image: homeHeroImage,
    ogTitle: `${site.name} | Konserter och körliv i Högalid`,
    ogDescription:
      "Nästa konsert, körens profil och vägen in i en aktiv ensemble på avancerad nivå i Högalid.",
    pageType: "home",
    jsonLd,
    body,
    preloadImage: {
      src: homeHeroImage,
      sizes: "(max-width: 991px) 100vw, 44vw",
    },
  });
}

function renderConcertsPage() {
  const upcomingSectionTitle =
    upcomingConcerts.length === 1 ? "Nästa konsert" : "Kommande konserter";
  const upcomingSectionEyebrow =
    upcomingConcerts.length === 1 ? "Aktuell konsert" : "Konserter";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Kommande konserter med ${site.name}`,
    itemListElement: upcomingConcerts
      .flatMap((concert) => concertEventsJsonLd(concert))
      .map((event, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: event,
      })),
  };
  const body = `<main>
  <section class="page-header">
    <div class="site-container page-header-grid">
      <div>
        <p class="eyebrow">Konserter</p>
        <h1 class="page-title">Aktuella konserter och tidigare program</h1>
        <p class="page-lead">Här finns information om kommande konserter samt ett urval av tidigare program.</p>
      </div>
      <aside class="calendar-panel">
        <p class="calendar-panel-kicker">Kalender</p>
        <h2 class="calendar-panel-title">Lägg till kommande konserter i kalendern.</h2>
        <p class="calendar-panel-copy">Du kan spara kalenderfilen manuellt eller prenumerera på kalendern.</p>
        <div class="calendar-panel-actions">
          ${button({
            href: "/kalender/kammarkoren-hogalid.ics",
            label: "Spara hela konsertkalendern",
            track: "add_to_calendar",
            location: "concerts_feed",
            variant: "secondary",
          })}
          ${button({
            href: "webcal://www.kammarkorenhogalid.se/kalender/kammarkoren-hogalid.ics",
            label: "Prenumerera automatiskt",
            track: "add_to_calendar_feed",
            location: "concerts_feed",
            variant: "ghost",
          })}
        </div>
      </aside>
    </div>
  </section>
  <section class="section-block">
    <div class="site-container">
      <div class="section-heading">
        <p class="eyebrow">${upcomingSectionEyebrow}</p>
        <h2 class="section-title">${upcomingSectionTitle}</h2>
      </div>
      <div class="concert-list">
        ${
          upcomingConcerts.length
            ? ""
            : renderNoUpcomingConcertPanel({
                panel: "calendar-panel",
                location: "concerts_upcoming",
                tag: "div",
                showKicker: false,
              })
        }
        ${upcomingConcerts
          .map(
            (concert, index) => `<article class="concert-card concert-card--upcoming">
          ${renderImage({
            src: concert.heroImage,
            alt: concert.heroImageAlt,
            className: "concert-card-image",
            sizes: "(max-width: 991px) 100vw, 42vw",
            position: concert.heroImagePosition,
          })}
          <div class="concert-card-body">
            <p class="concert-card-kicker">${index === 0 ? "Nästa konsert" : "Kommande konsert"}</p>
            <h3 class="concert-card-title">${concert.title}</h3>
            <p class="concert-card-meta">${formatConcertDateTime(concert)} · ${concert.venue}</p>
            <p class="concert-card-copy">${concert.summary}</p>${renderLunchTeaser(concert, "concerts_upcoming")}
            ${renderImageCredit(concert.imageCredit, "concert-card-credit")}
            <div class="concert-card-actions">
              ${
                hasTicketLink(concert)
                  ? concertTicketButtons(concert, {
                      location: "concerts_upcoming",
                      indent: "              ",
                    })
                  : ""
              }
              ${button({
                href: `/konserter/${concert.slug}/`,
                label: "Se konsertinfo",
                variant: "secondary",
              })}
              ${button({
                href: `/kalender/${concert.slug}.ics`,
                label: "Spara i kalendern",
                track: "add_to_calendar",
                location: "concerts_upcoming",
                variant: "ghost",
              })}
${concertEventButtonLine(concert, "concerts_upcoming", "              ")}            </div>
          </div>
        </article>`
          )
          .join("")}
      </div>
    </div>
  </section>
  <section class="section-block section-block--muted">
    <div class="site-container">
      <div class="section-heading">
        <p class="eyebrow">Tidigare program</p>
        <h2 class="section-title">Här kan du se vad vi har framfört tidigare.</h2>
      </div>
      <div class="archive-grid">
        ${pastConcerts.map((concert) => renderPastConcertCard(concert)).join("")}
      </div>
      <div class="section-actions">
        ${button({
          href: "/repertoar/",
          label: "Hela repertoaren sedan 2017",
          variant: "secondary",
          track: "repertoire",
          location: "concert_archive",
        })}
      </div>
    </div>
  </section>
  <section class="section-block">
    <div class="site-container section-grid">
      <div>
        <p class="eyebrow">Kommande projekt</p>
        <h2 class="section-title">${futureProjects[0].title}</h2>
        <p class="section-copy">${futureProjects[0].summary}</p>
        ${futureProjects[0].paragraphs
          .map((paragraph) => `<p class="section-copy">${paragraph}</p>`)
          .join("")}
      </div>
      <aside class="info-panel">
        <h3>Bekräftat hittills</h3>
        <ul class="bullet-list">
          ${futureProjects[0].bullets.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </aside>
    </div>
  </section>
</main>`;

  return renderLayout({
    pageTitle: `Konserter | ${site.name}`,
    description:
      "Se nästa konsert med Kammarkören Högalid, spara datumet i kalendern och bläddra bland tidigare program.",
    urlPath: "/konserter/",
    currentPath: "/konserter/",
    image: nextConcert?.socialImage,
    ogTitle: `Konserter | ${site.name}`,
    ogDescription:
      "Se nästa konsert, spara datumet i kalendern och upptäck tidigare program från Kammarkören Högalid.",
    pageType: "concerts",
    jsonLd,
    body,
    preloadImage: nextConcert
      ? {
          src: nextConcert.heroImage,
          sizes: "(max-width: 991px) 100vw, 42vw",
        }
      : undefined,
  });
}

function renderConcertDetailPage(concert) {
  const isPastConcert = new Date(concert.start) < now;
  const detailEyebrow = isPastConcert
    ? "Tidigare konsert"
    : concert.slug === nextConcert?.slug
      ? "Nästa konsert"
      : "Kommande konsert";
  const ticketActionsTitle = isPastConcert
    ? "Affisch och länkar"
    : hasTicketLink(concert)
      ? "Boka eller spara"
      : hasEventLink(concert)
        ? "Följ eller spara"
        : "Spara konserten";
  const performances = getConcertPerformances(concert);
  const events = concertEventsJsonLd(concert);
  const jsonLd =
    events.length === 1
      ? { "@context": "https://schema.org", ...events[0] }
      : { "@context": "https://schema.org", "@graph": events };

  const body = `<main>
  <section class="page-header page-header--event">
    <div class="site-container page-header-grid">
      <div>
        <p class="eyebrow">${detailEyebrow}</p>
        <h1 class="page-title">${concert.title}</h1>
        <p class="page-lead">${concert.teaser} ${concert.summary}</p>
        <p class="event-meta">${formatConcertDateTime(concert)} · ${concert.venue}</p>${
          !isPastConcert && hasTicketLink(concert)
            ? `
        <div class="hero-actions">
          ${concertTicketButtons(concert, {
            location: "concert_detail_header",
            indent: "          ",
          })}
        </div>`
            : ""
        }
      </div>
      <div class="media-card">
        ${renderImage({
          src: concert.heroImage,
          alt: concert.heroImageAlt,
          className: "media-card-image",
          sizes: "(max-width: 991px) 100vw, 44vw",
          eager: true,
          position: concert.heroImagePosition,
        })}
        ${renderImageCredit(concert.imageCredit)}
      </div>
    </div>
  </section>
  <section class="section-block">
    <div class="site-container detail-layout">
      <div class="detail-main">
        ${concert.description
          .map((paragraph) => `<p class="section-copy">${paragraph}</p>`)
          .join("")}${renderConcertLunch(concert)}
        <section class="detail-section">
          <h2>Program</h2>${
            concert.programIntro
              ? `\n          <p class="section-copy">${escapeHtml(concert.programIntro)}</p>`
              : ""
          }
          <ul class="bullet-list">
            ${concert.program.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </section>
        <section class="detail-section">
          <h2>Medverkande</h2>
          <ul class="bullet-list">
            ${concert.performers.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </section>
        ${renderConcertSocialVideoSection(concert)}
        ${
          isPastConcert
            ? ""
            : `<section class="detail-section">
          <h2>Planera ditt besök</h2>
          <div class="visit-grid">
            ${concert.planVisit
              .map(
                (item) => `<article class="visit-card">
              <h3>${item.title}</h3>
              <p>${renderTextWithAddressLink(item.body, concert, "concert_detail_visit")}</p>
            </article>`
              )
              .join("")}
          </div>
        </section>`
        }
      </div>
      <aside class="detail-aside">
        ${
          isPastConcert && featuredConcert
            ? `<div class="aside-card">
          <p class="aside-label">${featuredConcertLabel}</p>
          <h2>${featuredConcert.title}</h2>
          <p>${formatConcertDateTime(featuredConcert)} · ${featuredConcert.venue}</p>
          <div class="stack-actions">
            ${button({
              href: `/konserter/${featuredConcert.slug}/`,
              label: "Se nästa konsert",
              location: "concert_detail_sidebar",
            })}
          </div>
        </div>
        `
            : ""
        }<div class="aside-card">
          <p class="aside-label">Tid och plats</p>
          <h2>${concert.venue}</h2>
          <p>${formatConcertDateTime(concert)}</p>
          <p>${renderMapLink(concert.address, concertMapQuery(concert), "concert_detail_sidebar")}</p>
        </div>
        <div class="aside-card">
          <p class="aside-label">${ticketActionsTitle}</p>
          <div class="stack-actions">
            ${
              !isPastConcert && hasTicketLink(concert)
                ? concertTicketButtons(concert, {
                    location: "concert_detail_sidebar",
                    indent: "            ",
                  })
                : ""
            }
${concertEventButtonLine(concert, "concert_detail_sidebar")}            ${
              isPastConcert
                ? ""
                : button({
              href: `/kalender/${concert.slug}.ics`,
              label: "Lägg till i Apple/Outlook",
              track: "add_to_calendar",
              location: "concert_detail_sidebar",
              variant: "secondary",
            })
            }
            ${
              isPastConcert
                ? ""
                : performances
                    .map((performance) =>
                      button({
                        href: concertGoogleCalendarUrl(concert, performance),
                        label:
                          performances.length > 1
                            ? `Google Kalender, kl ${formatTime(performance.start)}`
                            : "Lägg till i Google Kalender",
                        track: "add_to_calendar",
                        location: "concert_detail_sidebar",
                        variant: "secondary",
                        newTab: true,
                      })
                    )
                    .join("\n            ")
            }
            ${
              hasPoster(concert)
                ? button({
                    href: concertPosterPath(concert),
                    label: "Ladda ner affisch (PDF)",
                    track: "download_poster",
                    location: "concert_detail_sidebar",
                    variant: "ghost",
                    download: true,
                  })
                : ""
            }
          </div>
        </div>
        <div class="aside-card">
          <p class="aside-label">Dela konserten</p>
          <div class="stack-actions">
            <button class="cta-button cta-button--ghost" data-share data-share-title="${escapeHtml(
              concert.title
            )}" data-share-text="${escapeHtml(
              `${concert.title} i ${concert.venue} ${formatDate(concert.start)}.`
            )}" data-track="share_concert" data-track-location="concert_detail_sidebar">Dela på mobilen</button>
            <button class="cta-button cta-button--ghost" data-copy-url data-track="copy_link" data-track-location="concert_detail_sidebar">Kopiera länk</button>
          </div>
        </div>
        <div class="aside-card">
          <p class="aside-label">Håll koll på fler datum</p>
          ${button({
            href: "/kalender/kammarkoren-hogalid.ics",
            label: "Hämta säsongens .ics-feed",
            track: "add_to_calendar_feed",
            location: "concert_detail_sidebar",
            variant: "ghost",
          })}
        </div>
        <div class="aside-card">
          ${button({
            href: "/konserter/",
            label: "Se alla konserter",
            track: "all_concerts",
            location: "concert_detail_sidebar",
            variant: "secondary",
          })}
        </div>
      </aside>
    </div>
  </section>
</main>`;

  return renderLayout({
    pageTitle: `${concert.title} | ${formatDate(concert.start)} | ${site.name}`,
    description: isPastConcert
      ? `${concert.title} framfördes i ${concert.venue} ${formatConcertShortDateTime(
          concert
        )}. Läs mer om programmet och medverkande.`
      : `${concert.title} i ${concert.venue} ${formatConcertShortDateTime(
          concert
        )}. Läs mer, lägg i kalendern och planera ditt besök.`,
    urlPath: `/konserter/${concert.slug}/`,
    currentPath: `/konserter/${concert.slug}/`,
    image: concert.socialImage,
    ogTitle: `${concert.title} | ${site.name}`,
    ogDescription: concert.summary,
    pageType: "concert_detail",
    jsonLd,
    body,
    preloadImage: {
      src: concert.heroImage,
      sizes: "(max-width: 991px) 100vw, 44vw",
    },
  });
}

function renderSimplePage({
  currentPath,
  pageTitle,
  description,
  title,
  lead,
  image,
  imageAlt,
  imageCredit,
  sections,
  pageType,
  jsonLd,
}) {
  const body = `<main>
  <section class="page-header">
    <div class="site-container page-header-grid">
      <div>
        <p class="eyebrow">${pageTitle.split(" | ")[0]}</p>
        <h1 class="page-title">${title}</h1>
        <p class="page-lead">${lead}</p>
      </div>
      ${
        image
          ? `<div class="media-card media-card--portrait">
        ${renderImage({
          src: image,
          alt: imageAlt || title,
          className: "media-card-image",
          sizes: "(max-width: 991px) 100vw, 44vw",
          eager: true,
        })}
        ${imageCredit ? `<p class="media-card-credit">${escapeHtml(imageCredit)}</p>` : ""}
      </div>`
          : ""
      }
    </div>
  </section>
  ${sections}
</main>`;

  return renderLayout({
    pageTitle,
    description,
    urlPath: currentPath,
    currentPath,
    image: image || site.choirImageSocial,
    ogTitle: pageTitle,
    ogDescription: description,
    pageType,
    jsonLd,
    body,
    preloadImage: image
      ? {
          src: image,
          sizes: "(max-width: 991px) 100vw, 44vw",
        }
      : undefined,
  });
}

function renderAboutPage() {
  const sections = `<section class="section-block">
  <div class="site-container two-column-copy">
    ${aboutPage.paragraphs.map((paragraph) => `<p class="section-copy">${paragraph}</p>`).join("")}
    <p class="section-copy">${futureProjects[0].aboutNote}</p>
  </div>
</section>
<section class="section-block section-block--muted">
  <div class="site-container section-grid">
    <div>
      <p class="eyebrow">${aboutPage.profileTitle}</p>
      <h2 class="section-title">Bred repertoar, hög nivå och varm körgemenskap.</h2>
      ${aboutPage.profileParagraphs
        .map((paragraph) => `<p class="section-copy">${paragraph}</p>`)
        .join("")}
      <div class="section-actions">
        ${button({
          href: "/repertoar/",
          label: "Se allt vi har sjungit sedan 2017",
          variant: "secondary",
          track: "repertoire",
          location: "about_profile",
        })}
      </div>
    </div>
    <div class="info-panel">
      <h2>Kören i korthet</h2>
      <ul class="bullet-list">
        <li>Från renässans till samtida och nyskriven körmusik</li>
        <li>Både a cappella, gudstjänstmedverkan och större orkesterprojekt</li>
        <li>Musikalisk fördjupning i en engagerad och varm ensemble</li>
      </ul>
    </div>
  </div>
</section>
<section class="section-block section-block--muted">
  <div class="site-container">
    <div class="section-heading">
      <p class="eyebrow">Körens profil</p>
      <h2 class="section-title">Repertoar, arbetssätt och sammanhang</h2>
    </div>
    <div class="proof-grid">
      ${proofCards
        .map(
          (card) => `<article class="proof-card"><h3>${card.title}</h3><p>${card.body}</p></article>`
        )
        .join("")}
    </div>
  </div>
</section>`;

  return renderSimplePage({
    currentPath: "/om-oss/",
    pageTitle: `Om Kammarkören Högalid | Kör på avancerad nivå`,
    description:
      "Läs om Kammarkören Högalid, vår nivå, vår repertoar och hur kören är förankrad i Högalids församling.",
    title: "Om Kammarkören Högalid",
    lead: aboutPage.intro,
    image: site.choirPerformanceImage,
    imageAlt: site.choirPerformanceImageAlt,
    imageCredit: site.choirPerformanceImageCredit,
    sections,
    pageType: "about",
  });
}

function renderConductorPage() {
  const sections = `<section class="section-block">
  <div class="site-container two-column-copy">
    ${conductorPage.paragraphs
      .map((paragraph) => `<p class="section-copy">${paragraph}</p>`)
      .join("")}
  </div>
</section>
<section class="section-block section-block--muted">
  <div class="site-container quote-panel">
    <p class="eyebrow">Citat</p>
    <blockquote>${conductorPage.quote}</blockquote>
  </div>
</section>`;

  return renderSimplePage({
    currentPath: "/dirigenten/",
    pageTitle: `Benedikt Melichar | Dirigent för ${site.name}`,
    description:
      "Läs mer om Benedikt Melichar, dirigent och konstnärlig ledare för Kammarkören Högalid.",
    title: "Dirigent Benedikt Melichar",
    lead: conductorPage.intro,
    image: site.conductorImage,
    imageAlt: site.conductorImageAlt,
    imageCredit: "",
    sections,
    pageType: "conductor",
  });
}

function joinFaqItems() {
  const voicesItem =
    recruitment.active && recruitment.voicesWanted?.length
      ? [
          {
            question: "Vilka stämmor söker ni just nu?",
            answer: `Just nu söker vi särskilt ${formatVoicesWanted(
              recruitment.voicesWanted
            )}.`,
          },
        ]
      : [];

  return [...voicesItem, ...joinFaq];
}

const repertoireUrlText = "kammarkorenhogalid.se/repertoar";

function renderFaqAnswer(text) {
  return escapeHtml(text)
    .replaceAll(
      joinPage.formUrl,
      `<a href="${joinPage.formUrl}" target="_blank" rel="noreferrer" data-track="join_choir" data-track-location="join_faq">${joinPage.formUrl.replace(
        /^https?:\/\//,
        ""
      )}</a>`
    )
    .replaceAll(
      site.email,
      `<a href="mailto:${site.email}" data-track="join_choir" data-track-location="join_faq">${site.email}</a>`
    )
    .replaceAll(
      repertoireUrlText,
      `<a href="/repertoar/" data-track="repertoire" data-track-location="join_faq">${repertoireUrlText}</a>`
    );
}

function renderJoinPage() {
  const faqItems = joinFaqItems();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
  const sections = `<section class="section-block">
  <div class="site-container section-grid">
    <div>
      ${joinPage.paragraphs.map((paragraph) => `<p class="section-copy">${paragraph}</p>`).join("")}
    </div>
    <div class="info-panel">
      <h2>Praktiskt</h2>
      <ul class="bullet-list">
        ${joinPage.practicals.map((item) => `<li>${item}</li>`).join("")}
      </ul>
      <p class="info-panel-link"><a href="/repertoar/" data-track="repertoire" data-track-location="join_practical">Se vad vi har sjungit sedan 2017 →</a></p>
    </div>
  </div>
</section>
<section class="section-block section-block--muted">
  <div class="site-container section-grid">
    <div class="step-list">
      <p class="eyebrow">Så går det till</p>
      <h2 class="section-title">Provsjungning steg för steg</h2>
      <ol class="numbered-list">
        ${joinPage.auditionSteps.map((step) => `<li>${step}</li>`).join("")}
      </ol>
    </div>
    <div class="calendar-panel">
      <p class="calendar-panel-kicker">Kontakt</p>
      <h2 class="calendar-panel-title">Intresseanmälan</h2>
      <p class="calendar-panel-copy">Skicka en intresseanmälan via Svenska kyrkans formulär eller mejla kören om du vill veta mer inför nästa provsjungning.</p>
      <div class="calendar-panel-actions">
        ${button({
          href: joinPage.formUrl,
          label: "Skicka intresseanmälan",
          track: "join_choir",
          location: "join_page",
          newTab: true,
        })}
        ${button({
          href: `mailto:${site.email}`,
          label: "Mejla kören",
          track: "join_choir",
          location: "join_page",
          variant: "ghost",
        })}
      </div>
    </div>
  </div>
</section>
<section class="section-block" id="vanliga-fragor">
  <div class="site-container">
    <div class="section-heading">
      <p class="eyebrow">Vanliga frågor</p>
      <h2 class="section-title">Frågor och svar om att sjunga i ${site.name}</h2>
    </div>
    <div class="visit-grid">
      ${faqItems
        .map(
          (item) => `<article class="visit-card faq-card">
        <h3>${escapeHtml(item.question)}</h3>
        <p>${renderFaqAnswer(item.answer)}</p>
      </article>`
        )
        .join("\n      ")}
    </div>
    <div class="section-actions">
      ${button({
        href: joinPage.formUrl,
        label: "Skicka intresseanmälan",
        track: "join_choir",
        location: "join_faq",
        newTab: true,
      })}
    </div>
  </div>
</section>`;

  return renderSimplePage({
    currentPath: "/sjung-med-oss/",
    pageTitle: `Sjung med oss | ${site.name}`,
    description:
      "Kammarkören Högalid i Stockholm tar in nya sångare inför varje termin. Läs hur provsjungning går till, när vi repeterar och svar på vanliga frågor.",
    title: "Sjung med oss",
    lead: joinPage.intro,
    image: joinPage.image || site.choirImage,
    imageAlt: joinPage.image ? joinPage.imageAlt : site.choirImageAlt,
    imageCredit: (joinPage.image ? joinPage.imageCredit : site.choirImageCredit) || "",
    sections,
    pageType: "join",
    jsonLd,
  });
}

const stockholmToday = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Stockholm",
}).format(now);

const repertoireEvents = repertoireYears.flatMap((yearEntry) =>
  yearEntry.events.map((event) => ({ ...event, year: yearEntry.year }))
);

function repertoireWorks(event) {
  return event.works.map(([composer, title, extra = {}]) => ({
    composer,
    title,
    ...extra,
  }));
}

function isRepertoireComposer(composer) {
  return Boolean(composer) && !nonComposers.includes(composer);
}

// Excerpts ("Sanctus ur Requiem") count as the parent work, and catalogue
// numbers or movement lists after a comma or colon are ignored.
function repertoireWorkKey(work) {
  const excerptOf = work.title.match(/\(?\bur ([^)]+)\)?\s*$/);
  const base = (excerptOf ? excerptOf[1] : work.title).split(/[,:(]/)[0];
  return `${work.composer || ""}|${base.trim().toLowerCase()}`;
}

function isUpcomingRepertoireEvent(event) {
  const dates = [event.date, ...(event.alsoOn || [])].filter(Boolean);
  return dates.length > 0 && dates.some((date) => date >= stockholmToday);
}

function composerSortName(composer) {
  return composerSortNames[composer] || composer.split(" ").at(-1);
}

function repertoireStats() {
  const works = new Set();
  const composerCounts = new Map();

  for (const event of repertoireEvents) {
    const composersInEvent = new Set();

    for (const work of repertoireWorks(event)) {
      works.add(repertoireWorkKey(work));

      if (isRepertoireComposer(work.composer)) {
        composersInEvent.add(work.composer);
      }
    }

    for (const composer of composersInEvent) {
      composerCounts.set(composer, (composerCounts.get(composer) || 0) + 1);
    }
  }

  const composers = [...composerCounts.entries()].map(([name, count]) => ({
    name,
    count,
    sortName: composerSortName(name),
  }));

  return {
    eventCount: repertoireEvents.filter((event) => !isUpcomingRepertoireEvent(event)).length,
    workCount: works.size,
    composers,
  };
}

function repertoireHighlightYears(highlight) {
  const years = new Set();

  for (const event of repertoireEvents) {
    if (
      repertoireWorks(event).some(
        (work) => work.composer === highlight.composer && work.title.startsWith(highlight.title)
      )
    ) {
      years.add(event.year);
    }
  }

  return [...years].sort((a, b) => a - b);
}

function repertoirePremieres() {
  return repertoireEvents.flatMap((event) =>
    repertoireWorks(event)
      .filter((work) => work.premiere)
      .map((work) => ({ ...work, year: event.year }))
  );
}

function formatRepertoireDate(event) {
  if (event.dateLabel) {
    return event.dateLabel;
  }

  if (!event.date) {
    return "";
  }

  return new Intl.DateTimeFormat("sv-SE", {
    day: "numeric",
    month: "long",
    timeZone: "Europe/Stockholm",
  }).format(new Date(`${event.date}T12:00:00Z`));
}

function repertoireConcertLinks(event, isUpcoming) {
  const linkedConcerts = (event.slugs || [])
    .map((slug) => concerts.find((concert) => concert.slug === slug))
    .filter((concert) => concert && hasConcertDetailPage(concert));

  if (!linkedConcerts.length) {
    return "";
  }

  if (isUpcoming) {
    return `\n        <div class="repertoire-event-actions">${linkedConcerts
      .map((concert) =>
        button({
          href: `/konserter/${concert.slug}/`,
          label: hasTicketLink(concert) ? "Biljetter och info" : "Läs om konserten",
          track: "concert_detail",
          location: "repertoire",
        })
      )
      .join("")}</div>`;
  }

  return `\n        <p class="repertoire-event-links">${linkedConcerts
    .map(
      (concert) =>
        `<a href="/konserter/${concert.slug}/" data-track="concert_archive_detail" data-track-location="repertoire">${
          linkedConcerts.length > 1 ? `Konsertsidan – ${escapeHtml(concert.venue)}` : "Läs om konserten"
        }</a>`
    )
    .join(" · ")}</p>`;
}

function renderRepertoireWork(work) {
  const tags = [
    work.premiere ? '<span class="repertoire-tag">Uruppförande</span>' : "",
    work.note ? `<span class="repertoire-tag repertoire-tag--muted">${escapeHtml(work.note)}</span>` : "",
  ].join("");

  return `<li data-repertoire-work>${
    work.composer ? `<span class="repertoire-composer">${escapeHtml(work.composer)}</span>` : ""
  }<span class="repertoire-work-title">${escapeHtml(work.title)}</span>${tags}</li>`;
}

function renderRepertoireEvent(event) {
  const isUpcoming = isUpcomingRepertoireEvent(event);
  const heading = event.name || event.type;
  const meta = [event.venue, event.note].filter(Boolean).map(escapeHtml).join(" · ");
  const date = formatRepertoireDate(event);

  return `<article class="repertoire-event${isUpcoming ? " repertoire-event--upcoming" : ""}" data-repertoire-event>
      <div class="repertoire-event-when">${
        date ? `<p class="repertoire-event-date">${escapeHtml(date)}</p>` : ""
      }${isUpcoming ? '<span class="repertoire-badge">Kommande</span>' : ""}</div>
      <div class="repertoire-event-body">
        ${event.name ? `<p class="repertoire-event-type">${escapeHtml(event.type)}</p>` : ""}
        <h4 class="repertoire-event-title">${escapeHtml(heading)}</h4>${
          meta ? `\n        <p class="repertoire-event-meta">${meta}</p>` : ""
        }
        <ul class="repertoire-works">
          ${repertoireWorks(event).map(renderRepertoireWork).join("\n          ")}
        </ul>${repertoireConcertLinks(event, isUpcoming)}
      </div>
    </article>`;
}

function renderComposerChip(composer) {
  return `<a href="#repertoar-lista" class="repertoire-chip" data-repertoire-query="${escapeHtml(
    composer.name
  )}">${escapeHtml(composer.name)} <span class="repertoire-chip-count" aria-label="${
    composer.count
  } framträdanden">${composer.count}</span></a>`;
}

function renderRepertoirePage() {
  const stats = repertoireStats();
  const yearsNewestFirst = [...repertoireYears].reverse();
  const firstYear = repertoireYears[0].year;
  const mostPerformed = [...stats.composers]
    .sort((a, b) => b.count - a.count || a.sortName.localeCompare(b.sortName, "sv"))
    .slice(0, 14);
  const alphabetical = [...stats.composers].sort(
    (a, b) => a.sortName.localeCompare(b.sortName, "sv") || a.name.localeCompare(b.name, "sv")
  );
  const premieres = repertoirePremieres();
  const description = `Allt Kammarkören Högalid har sjungit sedan ${firstYear}: ${stats.workCount} verk av ${stats.composers.length} tonsättare, från Byrd och Monteverdi till Pärt och nyskrivna uruppföranden.`;

  const sections = `<section class="fact-strip">
  <div class="site-container">
    <div class="fact-grid">
      <article class="fact-card">
        <p class="fact-value">${stats.workCount} verk</p>
        <p class="fact-label">från renässans till nyskrivet</p>
      </article>
      <article class="fact-card">
        <p class="fact-value">${stats.composers.length} tonsättare</p>
        <p class="fact-label">från Josquin och Byrd till Pärt och Tscholl</p>
      </article>
      <article class="fact-card">
        <p class="fact-value">${stats.eventCount} framträdanden</p>
        <p class="fact-label">konserter, gudstjänster och turnéer sedan ${firstYear}</p>
      </article>
    </div>
  </div>
</section>
<section class="section-block">
  <div class="site-container section-grid repertoire-intro-grid">
    <div>
      <p class="eyebrow">Ett urval</p>
      <h2 class="section-title">Större verk vi har framfört</h2>
      <ul class="repertoire-highlights">
        ${repertoirePage.highlights
          .map((highlight) => {
            const years = repertoireHighlightYears(highlight);
            return `<li><span class="repertoire-highlight-title">${escapeHtml(
              highlight.label || highlight.title
            )}</span><span class="repertoire-highlight-composer">${escapeHtml(
              highlight.composer
            )}${years.length ? ` · ${years.join(", ")}` : ""}</span></li>`;
          })
          .join("\n        ")}
      </ul>
      ${
        premieres.length
          ? `<h3 class="repertoire-subtitle">Uruppföranden</h3>
      <ul class="repertoire-highlights repertoire-highlights--compact">
        ${premieres
          .map(
            (work) =>
              `<li><span class="repertoire-highlight-title">${escapeHtml(
                work.title
              )}</span><span class="repertoire-highlight-composer">${escapeHtml(
                work.composer
              )} · ${work.year}</span></li>`
          )
          .join("\n        ")}
      </ul>`
          : ""
      }
    </div>
    <aside class="calendar-panel repertoire-cta-panel">
      ${
        featuredConcert
          ? `<p class="calendar-panel-kicker">${escapeHtml(featuredConcertLabel)}</p>
      <h2 class="calendar-panel-title">${escapeHtml(featuredConcert.title)}</h2>
      <p class="calendar-panel-copy">${escapeHtml(formatConcertDateTime(featuredConcert))} · ${escapeHtml(
        featuredConcert.venue
      )}</p>
      <div class="calendar-panel-actions">
        ${button({
          href: `/konserter/${featuredConcert.slug}/`,
          label: hasTicketLink(featuredConcert) ? "Biljetter och info" : "Läs om konserten",
          track: "concert_detail",
          location: "repertoire_aside",
        })}
      </div>`
          : renderNoUpcomingConcertPanel({ panel: "calendar-panel", location: "repertoire_aside", tag: "div" })
      }
      <div class="repertoire-cta-divider" role="presentation"></div>
      <p class="calendar-panel-kicker">Sjung med oss</p>
      <h2 class="calendar-panel-title">Vill du sjunga den här musiken?</h2>
      <p class="calendar-panel-copy">Vi söker sångare med god körvana och notläsning. Repetitioner torsdagar 18.30–21.30 i Högalids församlingshus.</p>
      <div class="calendar-panel-actions">
        ${button({
          href: "/sjung-med-oss/",
          label: "Så provsjunger du",
          variant: "secondary",
          track: "join_choir",
          location: "repertoire_aside",
        })}
      </div>
    </aside>
  </div>
</section>
<section class="section-block section-block--muted">
  <div class="site-container">
    <div class="section-heading">
      <p class="eyebrow">Tonsättare</p>
      <h2 class="section-title">De tonsättare vi har sjungit oftast</h2>
      <p class="section-copy">Siffran visar hur många konserter och gudstjänster tonsättaren har funnits med i. Välj ett namn för att se allt vi har sjungit.</p>
    </div>
    <div class="repertoire-chip-list">
      ${mostPerformed.map(renderComposerChip).join("\n      ")}
    </div>
    <details class="repertoire-all-composers">
      <summary>Visa alla ${stats.composers.length} tonsättare (A–Ö)</summary>
      <div class="repertoire-chip-list">
        ${alphabetical.map(renderComposerChip).join("\n        ")}
      </div>
    </details>
  </div>
</section>
<section class="section-block" id="repertoar-lista" data-repertoire>
  <div class="site-container">
    <div class="section-heading">
      <p class="eyebrow">År för år</p>
      <h2 class="section-title">Allt vi har sjungit sedan ${firstYear}</h2>
    </div>
    <div class="repertoire-toolbar">
      <form class="repertoire-search" role="search" data-repertoire-form>
        <label for="repertoire-query">Sök tonsättare, verk eller plats</label>
        <div class="repertoire-search-row">
          <input id="repertoire-query" type="search" name="q" autocomplete="off" placeholder="T.ex. Bach, Magnificat eller Vasamuseet" data-repertoire-input/>
          <button type="button" class="cta-button cta-button--ghost" data-repertoire-clear hidden>Rensa</button>
        </div>
      </form>
      <nav class="repertoire-year-nav" aria-label="Hoppa till år">
        ${yearsNewestFirst
          .map(
            (yearEntry) =>
              `<a href="#ar-${yearEntry.year}" class="repertoire-year-link" data-repertoire-year-link="${yearEntry.year}">${yearEntry.year}</a>`
          )
          .join("\n        ")}
      </nav>
      <p class="repertoire-status" aria-live="polite" data-repertoire-status></p>
    </div>
    <p class="repertoire-empty" data-repertoire-empty hidden>Inga träffar. Prova ett annat namn eller rensa sökningen.</p>
    ${yearsNewestFirst
      .map(
        (yearEntry) => `<section class="repertoire-year" id="ar-${yearEntry.year}" data-repertoire-year="${yearEntry.year}">
    <h3 class="repertoire-year-title">${yearEntry.year}</h3>${
      yearEntry.note ? `\n    <p class="repertoire-year-note">${escapeHtml(yearEntry.note)}</p>` : ""
    }
    ${[...yearEntry.events]
      .reverse()
      .map((event) => renderRepertoireEvent({ ...event, year: yearEntry.year }))
      .join("\n    ")}
  </section>`
      )
      .join("\n    ")}
  </div>
</section>
<section class="section-block section-block--muted">
  <div class="site-container section-grid">
    <div>
      <p class="eyebrow">Nästa kapitel</p>
      <h2 class="section-title">Hör oss live – eller sjung med.</h2>
      <p class="section-copy">Repertoaren växer varje termin. Kom och lyssna på nästa konsert i Högalidskyrkan, eller hör av dig om du vill vara med och sjunga nästa program.</p>
    </div>
    <div class="info-panel">
      <div class="stack-actions">
        ${button({
          href: "/konserter/",
          label: "Se kommande konserter",
          track: "concert_list",
          location: "repertoire_footer",
        })}
        ${button({
          href: "/sjung-med-oss/",
          label: "Sjung med oss",
          variant: "secondary",
          track: "join_choir",
          location: "repertoire_footer",
        })}
      </div>
    </div>
  </div>
</section>`;

  return renderSimplePage({
    currentPath: "/repertoar/",
    pageTitle: `Repertoar | ${site.name}`,
    description,
    title: repertoirePage.title,
    lead: repertoirePage.lead,
    image: site.choirImage,
    imageAlt: site.choirImageAlt,
    imageCredit: site.choirImageCredit,
    sections,
    pageType: "repertoire",
  });
}

function toIcsTimestamp(value) {
  const date = new Date(value);
  const pad = (number) => String(number).padStart(2, "0");
  return `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(
    date.getUTCDate()
  )}T${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}${pad(
    date.getUTCSeconds()
  )}Z`;
}

function escapeIcs(value) {
  return String(value)
    .replaceAll("\\", "\\\\")
    .replaceAll(";", "\\;")
    .replaceAll(",", "\\,")
    .replaceAll("\n", "\\n");
}

function renderIcsCalendar(items, calendarName) {
  const events = items
    .flatMap((concert) => {
      const detailsUrl = absoluteUrl(
        concert.slug ? `/konserter/${concert.slug}/` : "/konserter/"
      );
      const eventLine = hasEventLink(concert)
        ? `\nFacebook-evenemang: ${concert.eventUrl}`
        : "";
      const baseUid =
        concert.slug || concert.title.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-");
      const performances = getConcertPerformances(concert);

      return performances.map((performance) => {
        // Keep single-performance UIDs unchanged so subscribed calendars stay in sync.
        const uid =
          performances.length > 1
            ? `${baseUid}-${formatTime(performance.start).replace(":", "")}`
            : baseUid;
        const fullDescription = `${concert.summary}\n\n${concertAccessLine(
          concert,
          performance
        )}${eventLine}\nMer information: ${detailsUrl}`;

        return `BEGIN:VEVENT
UID:${uid}@kammarkorenhogalid.se
DTSTAMP:${toIcsTimestamp(concert.updatedAt || concert.start)}
DTSTART:${toIcsTimestamp(performance.start)}
DTEND:${toIcsTimestamp(performance.end || performance.start)}
SUMMARY:${escapeIcs(concert.title)}
DESCRIPTION:${escapeIcs(fullDescription)}
LOCATION:${escapeIcs(`${concert.venue}${concert.address ? `, ${concert.address}` : ""}`)}
URL:${detailsUrl}
END:VEVENT`;
      });
    })
    .join("\n");

  return `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Kammarkören Högalid//Konsertkalender//SV
CALSCALE:GREGORIAN
METHOD:PUBLISH
X-WR-CALNAME:${escapeIcs(calendarName)}
X-WR-TIMEZONE:Europe/Stockholm
${events}
END:VCALENDAR
`;
}

function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function renderRobotsTxt() {
  return `User-agent: *
Allow: /

Sitemap: ${absoluteUrl("/sitemap.xml")}
`;
}

function renderSitemapXml() {
  const urls = [
    "/",
    "/konserter/",
    "/om-oss/",
    "/dirigenten/",
    "/sjung-med-oss/",
    "/repertoar/",
    ...detailedConcerts.map((concert) => `/konserter/${concert.slug}/`),
  ];

  const entries = urls
    .map((urlPath) => `  <url>
    <loc>${escapeXml(absoluteUrl(urlPath))}</loc>
  </url>`)
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

async function writeFile(relativePath, content) {
  const target = path.join(publicDir, relativePath);
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, content, "utf8");
}

async function removeGeneratedConcertFiles() {
  for (const concert of concerts) {
    if (!concert.slug) {
      continue;
    }

    await fs.rm(path.join(publicDir, "konserter", concert.slug), {
      recursive: true,
      force: true,
    });
    await fs.rm(path.join(publicDir, "kalender", `${concert.slug}.ics`), {
      force: true,
    });
  }
}

async function main() {
  await removeGeneratedConcertFiles();

  await writeFile("index.html", renderHomePage());
  await writeFile("konserter/index.html", renderConcertsPage());
  await writeFile("om-oss/index.html", renderAboutPage());
  await writeFile("dirigenten/index.html", renderConductorPage());
  await writeFile("sjung-med-oss/index.html", renderJoinPage());
  await writeFile("repertoar/index.html", renderRepertoirePage());

  for (const concert of detailedConcerts) {
    await writeFile(
      `konserter/${concert.slug}/index.html`,
      renderConcertDetailPage(concert)
    );
  }

  for (const concert of upcomingConcerts) {
    await writeFile(
      `kalender/${concert.slug}.ics`,
      renderIcsCalendar([concert], `${concert.title} | ${site.name}`)
    );
  }

  await writeFile(
    "kalender/kammarkoren-hogalid.ics",
    renderIcsCalendar(upcomingConcerts, `${site.name} – kommande konserter`)
  );
  await writeFile("robots.txt", renderRobotsTxt());
  await writeFile("sitemap.xml", renderSitemapXml());
}

await main();
