/// <reference types="bun" />
// cspell:ignore googletagmanager

import { beforeAll, describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import {
  chatNews,
  news,
  productJsonLd,
  products,
  site,
  siteName,
  siteOgImage,
} from "../../src/lib/swarrow/content";

let html = "";
let chatHtml = "";
let callHtml = "";
let lineHtml = "";
let cmsHtml = "";
let securityHtml = "";
let privacyHtml = "";
let robots = "";
let sitemap = "";
let modalSource = "";
let layoutSource = "";

const countMatches = (value: string, pattern: RegExp) =>
  Array.from(value.matchAll(pattern)).length;

const headingLevels = (source: string) =>
  Array.from(source.matchAll(/<h([1-6])\b/g), (match) => Number(match[1]));

const hasNoHeadingLevelSkips = (levels: number[]) => {
  let deepestSeen = 0;
  for (const level of levels) {
    if (level > deepestSeen + 1) return false;
    deepestSeen = Math.max(deepestSeen, level);
  }
  return true;
};

const metaContentOf = (
  source: string,
  kind: "name" | "property",
  key: string,
) =>
  source.match(
    new RegExp(`<meta ${kind}="${key}" content="([^"]*)"\\s*\\/?>`),
  )?.[1];

beforeAll(async () => {
  [
    html,
    chatHtml,
    callHtml,
    lineHtml,
    cmsHtml,
    securityHtml,
    privacyHtml,
    robots,
    sitemap,
    modalSource,
    layoutSource,
  ] = await Promise.all([
    Bun.file("build/index.html").text(),
    Bun.file("build/chat.html").text(),
    Bun.file("build/call.html").text(),
    Bun.file("build/line.html").text(),
    Bun.file("build/cms.html").text(),
    Bun.file("build/security/index.html").text(),
    Bun.file("build/privacy/index.html").text(),
    Bun.file("build/robots.txt").text(),
    Bun.file("build/sitemap.xml").text(),
    Bun.file("src/lib/swarrow/ContactModal.svelte").text(),
    Bun.file("src/routes/+layout.svelte").text(),
  ]);
});

describe("Swarrow and Vecta brand roles", () => {
  test("keeps the Swarrow header and uses the linked Vecta company footer", () => {
    expect(html).toContain('content="Swarrow"');
    expect(html).toContain('src="/swarrow/icon.png"');
    expect(html).toContain('class="brand-name');
    expect(html).not.toContain('src="/swarrow/logo.svg"');
    expect(html).not.toContain('src="/swarrow/footer-logo.svg"');

    const footer = html.match(/<footer[^>]*>[\s\S]*?<\/footer>/)?.[0] ?? "";
    expect(footer).toContain('src="/vecta/logo_horizontal.svg"');
    expect(footer).toContain('href="https://www.vecta.co.jp"');
    expect(footer).toContain('aria-label="Vectaのウェブサイトへ"');
    expect(footer).not.toContain("地域の知識を誰もが使える社会へ");
    expect(footer).toContain("〒150-0002");
    expect(footer).toContain("東京都渋谷区渋谷2-19-15");
    expect(footer).toContain("宮益坂ビルディング609");
    expect(footer).not.toContain("サイトマップ");
    expect(footer).not.toContain("https://www.vecta.co.jp/#concept");
    expect(footer).not.toContain("https://www.vecta.co.jp/#projects");
    expect(footer).not.toContain("https://www.vecta.co.jp/#articles");
    expect(footer).not.toContain("https://www.vecta.co.jp/#company");
    expect(footer).toMatch(/© \d{4} Vecta\. All rights reserved\./);
    expect(footer).not.toContain("Swarrow");

    // ヘッダー・フッターは +layout.svelte 由来になったが、HTML 出力自体は変わらない。
    expect(layoutSource).toContain("<header");
    expect(layoutSource).toContain("<footer");
    expect(layoutSource).not.toContain("sc-cta");
    expect(layoutSource).not.toContain("導入について相談する");
  });

  test("uses a municipal organization label without changing request fields", () => {
    expect(modalSource).toContain("自治体・団体名");
    expect(modalSource).toContain("資料ダウンロード");
    for (const field of [
      "companyName",
      "department",
      "name",
      "email",
      "inquiry",
      "turnstileToken",
    ]) {
      expect(modalSource).toContain(field);
    }
    expect(modalSource).not.toContain("nameKana");
    expect(modalSource).not.toContain("ふりがな");
    expect(modalSource).toContain("FALLBACK_DOWNLOAD_REQUEST_API_URL");
  });

  test("keeps required marks beside their field labels", () => {
    expect(countMatches(modalSource, /class="field-label"/g)).toBe(5);
    expect(
      countMatches(
        modalSource,
        /class="field-label">[\s\S]*?class="required"/g,
      ),
    ).toBe(3);
    expect(modalSource).toContain("white-space: nowrap");
  });

  test("centers compact controls with a three-line inquiry", () => {
    expect(modalSource).toContain('rows="3"');
    expect(modalSource).toContain("max-width: 440px");
    expect(modalSource).toContain("margin-inline: auto");
    expect(modalSource).toContain("box-sizing: border-box");
  });
});

describe("Swarrow series homepage", () => {
  test("puts all seven product links in the first section without a separate video hero", () => {
    const main =
      html.match(/<main id="top"[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
    const firstSection =
      main.match(/^\s*<section id="products"[\s\S]*?<\/section>/)?.[0] ?? "";
    expect(firstSection).toContain("自治体向けAIサービス");
    expect(hasNoHeadingLevelSkips(headingLevels(main))).toBe(true);

    for (const { href, name } of products) {
      const card = Array.from(
        firstSection.matchAll(/<a class="product-card\b[^>]*>[\s\S]*?<\/a>/g),
        ([link]) => link,
      ).find((link) => link.includes(`href="${href}"`));
      expect(card).toContain(name);
    }
    expect(main).not.toMatch(
      /<video\b|<button\b|id="(?:knowledge|operations|case)"/,
    );
  });
});

describe("SwarrowChat page", () => {
  test("renders the chat feature band and chat-specific customer success copy", () => {
    expect(chatHtml).toContain("SwarrowChat");
    expect(chatHtml).toContain("自治体ホームページ AIチャットボット");
    expect(chatHtml).toContain("/swarrow-chat/sample-chat-balanced.webp");
    expect(chatNews.map((item) => item.href)).toContain(
      "https://www.vecta.co.jp/article/miyakonojo-ai-window-nhk/",
    );
    expect(chatHtml).not.toContain(
      "https://news.web.nhk/newsweb/na/nd-20261017de60863",
    );
    expect(chatHtml).toContain('id="support"');
    expect(chatHtml).not.toContain('id="chat"');
    expect(chatHtml).not.toContain('id="call"');
  });

  test("renders exactly one h1 heading", () => {
    expect(countMatches(chatHtml, /<h1\b/g)).toBe(1);
  });

  test("never skips a heading level", () => {
    expect(hasNoHeadingLevelSkips(headingLevels(chatHtml))).toBe(true);
  });

  test("publishes a product-specific search and social contract", () => {
    const product = products.find((item) => item.id === "chat");
    if (!product) throw new Error("chat product not found");
    const title = `SwarrowChat｜${product.category}`;
    const canonicalUrl = `${site}${product.href}`;
    const ogImageUrl = `${site}${product.ogImage.path}`;

    expect(chatHtml.match(/<title>([^<]+)<\/title>/)?.[1]).toBe(title);
    expect(title).not.toBe(
      "Swarrow｜自治体ホームページ AIチャットボット・自治体AIコールセンター",
    );
    expect(metaContentOf(chatHtml, "name", "description")).toBe(
      product.metaDescription,
    );
    expect(
      countMatches(
        chatHtml,
        new RegExp(
          `<link rel="canonical" href="${canonicalUrl.replace(/\//g, "\\/")}"\\s*\\/?>`,
          "g",
        ),
      ),
    ).toBe(1);
    expect(metaContentOf(chatHtml, "name", "robots")).toBe("index,follow");
    expect(metaContentOf(chatHtml, "property", "og:site_name")).toBe(siteName);
    expect(metaContentOf(chatHtml, "property", "og:locale")).toBe("ja_JP");
    expect(metaContentOf(chatHtml, "property", "og:title")).toBe(title);
    expect(metaContentOf(chatHtml, "property", "og:description")).toBe(
      product.metaDescription,
    );
    expect(metaContentOf(chatHtml, "property", "og:url")).toBe(canonicalUrl);
    expect(metaContentOf(chatHtml, "property", "og:image")).toBe(ogImageUrl);
    expect(metaContentOf(chatHtml, "property", "og:image:width")).toBe(
      String(product.ogImage.width),
    );
    expect(metaContentOf(chatHtml, "property", "og:image:height")).toBe(
      String(product.ogImage.height),
    );
    expect(metaContentOf(chatHtml, "name", "twitter:card")).toBe(
      "summary_large_image",
    );
    expect(metaContentOf(chatHtml, "name", "twitter:title")).toBe(title);
    expect(metaContentOf(chatHtml, "name", "twitter:description")).toBe(
      product.metaDescription,
    );
    expect(metaContentOf(chatHtml, "name", "twitter:image")).toBe(ogImageUrl);
    expect(existsSync(`static${product.ogImage.path}`)).toBe(true);
  });

  test("publishes structured data for the chat service alone", () => {
    const match = chatHtml.match(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
    );
    expect(match).not.toBeNull();
    expect(JSON.parse(match?.[1] ?? "{}")).toEqual(productJsonLd("chat"));
  });
});

describe("SwarrowCall page", () => {
  test("renders the Call scenic voice illustration, capabilities, and support", () => {
    expect(callHtml).toContain("SwarrowCall");
    expect(callHtml).toContain("自治体AIコールセンター");
    expect(callHtml).toContain("/swarrow-call/hero-operator-desktop-v6.webp");
    expect(callHtml).toContain("/swarrow-call/hero-operator-mobile-v6.webp");
    for (const capability of [
      "タイマー架電",
      "代表電話の取次と申し送り",
      "一括発信",
    ]) {
      expect(callHtml).toContain(capability);
    }
    expect(callHtml).toContain('id="support"');
  });

  test("renders exactly one h1 heading", () => {
    expect(countMatches(callHtml, /<h1\b/g)).toBe(1);
  });

  test("never skips a heading level", () => {
    expect(hasNoHeadingLevelSkips(headingLevels(callHtml))).toBe(true);
  });

  test("publishes a product-specific search and social contract", () => {
    const product = products.find((item) => item.id === "call");
    if (!product) throw new Error("call product not found");
    const title = `SwarrowCall｜${product.category}`;
    const canonicalUrl = `${site}${product.href}`;
    const ogImageUrl = `${site}${product.ogImage.path}`;

    expect(callHtml.match(/<title>([^<]+)<\/title>/)?.[1]).toBe(title);
    expect(title).not.toBe(
      "Swarrow｜自治体ホームページ AIチャットボット・自治体AIコールセンター",
    );
    expect(metaContentOf(callHtml, "name", "description")).toBe(
      product.metaDescription,
    );
    expect(
      countMatches(
        callHtml,
        new RegExp(
          `<link rel="canonical" href="${canonicalUrl.replace(/\//g, "\\/")}"\\s*\\/?>`,
          "g",
        ),
      ),
    ).toBe(1);
    expect(metaContentOf(callHtml, "name", "robots")).toBe("index,follow");
    expect(metaContentOf(callHtml, "property", "og:site_name")).toBe(siteName);
    expect(metaContentOf(callHtml, "property", "og:locale")).toBe("ja_JP");
    expect(metaContentOf(callHtml, "property", "og:title")).toBe(title);
    expect(metaContentOf(callHtml, "property", "og:description")).toBe(
      product.metaDescription,
    );
    expect(metaContentOf(callHtml, "property", "og:url")).toBe(canonicalUrl);
    expect(metaContentOf(callHtml, "property", "og:image")).toBe(ogImageUrl);
    expect(metaContentOf(callHtml, "property", "og:image:width")).toBe(
      String(product.ogImage.width),
    );
    expect(metaContentOf(callHtml, "property", "og:image:height")).toBe(
      String(product.ogImage.height),
    );
    expect(metaContentOf(callHtml, "name", "twitter:card")).toBe(
      "summary_large_image",
    );
    expect(metaContentOf(callHtml, "name", "twitter:title")).toBe(title);
    expect(metaContentOf(callHtml, "name", "twitter:description")).toBe(
      product.metaDescription,
    );
    expect(metaContentOf(callHtml, "name", "twitter:image")).toBe(ogImageUrl);
    expect(existsSync(`static${product.ogImage.path}`)).toBe(true);
  });

  test("publishes structured data for the call service alone", () => {
    const match = callHtml.match(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
    );
    expect(match).not.toBeNull();
    expect(JSON.parse(match?.[1] ?? "{}")).toEqual(productJsonLd("call"));
  });
});

describe("navigation and conversion", () => {
  test("all in-page links point to rendered targets", () => {
    const ids = new Set(
      Array.from(html.matchAll(/\sid="([^"]+)"/g), (match) => match[1]),
    );
    const internalTargets = Array.from(
      html.matchAll(/href="#([^"]+)"/g),
      (match) => match[1],
    );

    for (const target of internalTargets) {
      expect(ids.has(target)).toBe(true);
    }
  });

  test("shows the products, news and existing Vecta contact route in order", () => {
    const ids = ["products", "news", "contact"];
    const positions = ids.map((id) => html.indexOf(`id="${id}"`));
    expect(positions.every((position) => position >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
    expect(html).toContain('href="https://www.vecta.co.jp/#contact"');
    expect(html).not.toContain("まずは資料でご確認ください。");
  });
});

describe("crawlability baseline", () => {
  test("publishes Japanese HTML with one canonical URL", () => {
    expect(html).toContain('<html lang="ja">');
    expect(
      countMatches(
        html,
        /<link rel="canonical" href="https:\/\/swarrow\.com\/"\s*\/?>/g,
      ),
    ).toBe(1);
    expect(html).toContain('<meta name="robots" content="index,follow"');
    expect(html).not.toMatch(/noindex/i);
  });

  test("advertises the root sitemap without blocking crawlers", () => {
    expect(robots).toContain("User-agent: *");
    expect(robots).toContain("Disallow:\n");
    expect(robots).toContain("Sitemap: https://swarrow.com/sitemap.xml");
  });

  test("lists the published canonical URLs in the sitemap", () => {
    const locations = Array.from(
      sitemap.matchAll(/<loc>([^<]+)<\/loc>/g),
      (match) => match[1],
    );
    expect(locations).toEqual([
      "https://swarrow.com/",
      "https://swarrow.com/chat",
      "https://swarrow.com/call",
      "https://swarrow.com/line",
      "https://swarrow.com/cms",
      "https://swarrow.com/form",
      "https://swarrow.com/alert",
      "https://swarrow.com/reserve",
      "https://swarrow.com/security/",
      "https://swarrow.com/cms/checks",
    ]);
  });

  test("makes the security page discoverable and indexable", () => {
    const footer = html.match(/<footer[^>]*>[\s\S]*?<\/footer>/)?.[0] ?? "";
    expect(footer).toContain('href="/security/"');
    expect(countMatches(securityHtml, /<h1\b/g)).toBe(1);
    expect(hasNoHeadingLevelSkips(headingLevels(securityHtml))).toBe(true);
    expect(securityHtml).toContain(
      '<link rel="canonical" href="https://swarrow.com/security/"',
    );
    expect(securityHtml).not.toMatch(/name="robots" content="[^"]*noindex/);
    expect(metaContentOf(securityHtml, "property", "og:url")).toBe(
      "https://swarrow.com/security/",
    );
  });
});

describe("Google Analytics and privacy disclosure", () => {
  test("renders exactly one environment-configured Google tag", () => {
    expect(countMatches(html, /googletagmanager\.com\/gtag\/js\?id=/g)).toBe(1);
    expect(countMatches(html, /G-TEST0000000/g)).toBe(1);
  });

  test("links a noindex privacy disclosure without expanding the sitemap", () => {
    const footer = html.match(/<footer[^>]*>[\s\S]*?<\/footer>/)?.[0] ?? "";

    expect(footer).toContain('href="/privacy/"');
    expect(footer).toContain("プライバシーについて");
    expect(privacyHtml).toContain('<meta name="robots" content="noindex"');
    expect(privacyHtml).toContain("Google Analytics 4");
    expect(privacyHtml).toContain("Google Analytics Opt-out Browser Add-on");
    expect(sitemap).not.toContain("https://swarrow.com/privacy/");
  });
});

describe("final search contract", () => {
  const metaContent = (kind: "name" | "property", key: string) =>
    html.match(
      new RegExp(`<meta ${kind}="${key}" content="([^"]*)"\\s*\\/?>`),
    )?.[1];

  test("keeps visible metadata and social metadata consistent", () => {
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    const description = metaContent("name", "description");
    expect(title).toBe(
      "Swarrow｜自治体向けAIチャット・CMS・LINE運用・AI電話・電子申請・施設予約・防災",
    );
    expect(description).toContain("SwarrowChat");
    expect(description).toContain("SwarrowSite");
    expect(description).toContain("SwarrowPost");
    expect(description).toContain("SwarrowCall");
    expect(description).toContain("SwarrowReserve");
    expect(description).toContain("SwarrowAlert");
    expect(description).toContain("SwarrowForm");
    expect(description).toContain("CMS");
    expect(description).toContain("LINE");
    expect(metaContent("property", "og:site_name")).toBe("Swarrow");
    expect(metaContent("property", "og:locale")).toBe("ja_JP");
    expect(metaContent("property", "og:title")).toBe(title);
    expect(metaContent("name", "twitter:title")).toBe(title);
    expect(metaContent("property", "og:description")).toBe(description);
    expect(metaContent("name", "twitter:description")).toBe(description);
    expect(metaContent("property", "og:url")).toBe("https://swarrow.com/");

    const ogImageUrl = `${site}${siteOgImage.path}`;
    expect(metaContent("property", "og:image")).toBe(ogImageUrl);
    expect(metaContent("property", "og:image:width")).toBe(
      String(siteOgImage.width),
    );
    expect(metaContent("property", "og:image:height")).toBe(
      String(siteOgImage.height),
    );
    expect(metaContent("name", "twitter:card")).toBe("summary_large_image");
    expect(metaContent("name", "twitter:image")).toBe(ogImageUrl);
    expect(existsSync(`static${siteOgImage.path}`)).toBe(true);
  });

  test("renders one H1 and all seven services in visible body content", () => {
    const body = html.split("<body")[1] ?? "";
    expect(countMatches(body, /<h1\b/g)).toBe(1);
    expect(body).toContain("SwarrowChat");
    expect(body).toContain("SwarrowSite");
    expect(body).toContain("SwarrowPost");
    expect(body).toContain("SwarrowCall");
    expect(body).not.toMatch(/みどり野市|うみかぜ町|あさひ野市|こもれび市/);
    expect(body).not.toMatch(
      /問い合わせ全体を70%削減|負担を半減|最高精度|No\.?1|正確性を保証|回答を保証|誤回答はありません|ハルシネーションゼロ|どんな質問にも|他社より正確|100問|月次/,
    );
  });

  test("publishes parseable structured data matching visible services", () => {
    const body = html.split("<body")[1] ?? "";
    const match = html.match(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
    );
    expect(match).not.toBeNull();
    const data = JSON.parse(match?.[1] ?? "{}");
    const graph = data["@graph"] as Array<Record<string, unknown>>;
    const services = graph.filter((item) => item["@type"] === "Service");
    expect(graph.some((item) => item["@type"] === "WebSite")).toBe(true);
    expect(services).toHaveLength(7);
    const headings = Array.from(
      body.matchAll(/<h2 id="product-[^"]+"[^>]*>([\s\S]*?)<\/h2>/g),
      ([, title]) => title.replace(/<[^>]+>/g, "").trim(),
    );
    expect(headings).toEqual(
      services.map((service) => String(service.serviceType)),
    );
    for (const service of services) {
      expect(body).toContain(String(service.name));
    }
  });

  test("keeps every referenced Swarrow media file present", () => {
    const media = new Set(
      Array.from(
        html.matchAll(/(?:src|poster)="(\/swarrow-(?:call|chat)\/[^"]+)"/g),
        (match) => match[1],
      ),
    );
    expect(media.size).toBeGreaterThan(0);
    for (const path of media) {
      expect(existsSync(`static${path}`)).toBe(true);
    }
  });
});

describe("service inquiries", () => {
  test("keeps Chat and Call sources distinct without hero CTAs", () => {
    for (const [product, page] of [
      ["chat", chatHtml],
      ["call", callHtml],
    ] as const) {
      expect(page).toContain(`https://www.vecta.co.jp/contact/${product}/`);
      expect(page).toContain('id="contact"');
    }
  });
});

describe("news", () => {
  test("shows three recent items and keeps the full archive reachable", () => {
    for (const [page, items] of [
      [html, news],
      [chatHtml, chatNews],
    ] as const) {
      const section =
        page.match(/<section id="news"[\s\S]*?<\/section>/)?.[0] ?? "";
      expect(countMatches(section, /<li\b/g)).toBe(3);
      expect(section).toContain('href="https://www.vecta.co.jp/article/"');
      for (const item of items.slice(0, 3)) {
        expect(section).toContain(`href="${item.href}"`);
      }
    }
  });
});

describe("LINE and CMS landing pages", () => {
  test("uses current SwarrowPost features and the rich menu screen", () => {
    expect(lineHtml).toContain("リッチメニューを職員が編集");
    expect(lineHtml).toContain('src="/line/rich-menu.jpg"');
    expect(lineHtml).not.toContain("/line/hero.webp");
    expect(lineHtml).not.toContain("LINEで相談と案内");
    expect(lineHtml).toContain("承認と配信権限を管理");
  });
  test("renders separate service pages with usable inquiry sources and media", () => {
    for (const [id, page, name, heading, image] of [
      [
        "line",
        lineHtml,
        "SwarrowPost",
        "自治体LINE運用システム",
        "/line/delivery.jpg",
      ],
      [
        "cms",
        cmsHtml,
        "SwarrowSite",
        "自治体ホームページCMS",
        "/cms/management.jpg",
      ],
    ] as const) {
      expect(countMatches(page, /<h1\b/g)).toBe(1);
      expect(hasNoHeadingLevelSkips(headingLevels(page))).toBe(true);
      expect(page).toContain(heading);
      expect(page).toContain(`href="https://swarrow.com/${id}"`);
      expect(page).toContain(`https://www.vecta.co.jp/contact/${id}/`);
      expect(metaContentOf(page, "property", "og:image")).toBe(
        `${site}${image}`,
      );
      expect(page).toContain(
        id === "line"
          ? "/line/hero-neighborhood-desktop-v2.webp"
          : "/cms/hero-riverside-desktop-v2.webp",
      );
      expect(page).toContain(
        id === "line"
          ? "/line/hero-neighborhood-mobile-v2.webp"
          : "/cms/hero-riverside-mobile-v2.webp",
      );
      const device =
        id === "line"
          ? "/devices/post-desktop-phone-v4.webp"
          : "/devices/site-desktop-v4.webp";
      expect(page).toContain(`src="${device}"`);
      expect(existsSync(`static${device}`)).toBe(true);
      expect(existsSync(`static${image}`)).toBe(true);
      expect(metaContentOf(page, "property", "og:url")).toBe(`${site}/${id}`);
      expect(metaContentOf(page, "name", "robots")).toBe("index,follow");
      const data = JSON.parse(
        page.match(
          /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
        )?.[1] ?? "{}",
      );
      expect(data.name).toBe(name);
      expect(data.url).toBe(`${site}/${id}`);
      const inquiry =
        page.match(/<section id="contact"[\s\S]*?<\/section>/)?.[0] ?? "";
      expect(inquiry).not.toContain("JQA-IM2262");
      expect(page).toContain("JQA-IM2262");
      expect(page).not.toMatch(/SMS|Swarrow Chat|Swarrow Site/);
    }
  });
});

describe("SwarrowSite check inventory", () => {
  test("publishes an indexable reference linked from the product page", async () => {
    const checks = await Bun.file("build/cms/checks.html").text();
    expect(cmsHtml).toContain('href="/cms/checks"');
    expect(checks).toContain(
      '<link rel="canonical" href="https://swarrow.com/cms/checks"',
    );
    expect(countMatches(checks, /<h1\b/g)).toBe(1);
    expect(checks).toContain("現在の自動チェック");
    expect(checks).toContain("職員が確認する基準と方法");
    expect(checks).toContain("任意のAI文章チェック");
    expect(checks).toContain("画像説明の入力");
    expect(checks).not.toMatch(/name="robots" content="[^"]*noindex/);
  });
});

test("makes facility reservations reachable through the product menu and dedicated inquiry form", async () => {
  const reserve = await Bun.file("build/reserve.html").text();
  const header = html.match(/<header\b[\s\S]*?<\/header>/)?.[0] ?? "";
  expect(header).toMatch(/<summary\b[^>]*>\s*製品/);
  for (const { href } of products) expect(header).toContain(`href="${href}"`);
  expect(reserve).toContain(
    'rel="canonical" href="https://swarrow.com/reserve"',
  );
  expect(reserve).toContain('src="https://www.vecta.co.jp/contact/reserve/"');
  expect(reserve).toContain("スマートロックの連携を検証中");
  expect(countMatches(reserve, /<h1\b/g)).toBe(1);
  expect(hasNoHeadingLevelSkips(headingLevels(reserve))).toBe(true);
  for (const [, path] of reserve.matchAll(
    /(?:src|srcset)="(\/reserve\/[^"]+)"/g,
  )) {
    expect(existsSync(`static${path}`)).toBe(true);
  }
});

test("groups seven products and links the new services to the right inquiry forms and articles", async () => {
  const header = html.match(/<header\b[\s\S]*?<\/header>/)?.[0] ?? "";
  expect(header).toContain("情報発信・住民対応");
  expect(header).toContain("行政手続き・施設管理");
  for (const [id, slug] of [
    ["form", "swarrowform-202612"],
    ["alert", "swarrowalert-202701"],
  ]) {
    const page = await Bun.file(`build/${id}.html`).text();
    expect(page).toContain(`rel="canonical" href="https://swarrow.com/${id}"`);
    expect(page).toContain(`src="https://www.vecta.co.jp/contact/${id}/"`);
    expect(page).toContain(`href="https://www.vecta.co.jp/article/${slug}/"`);
    expect(countMatches(page, /<h1\b/g)).toBe(1);
    expect(hasNoHeadingLevelSkips(headingLevels(page))).toBe(true);
    for (const [, path] of page.matchAll(/src="(\/(?:form|alert)\/[^"]+)"/g)) {
      expect(existsSync(`static${path}`)).toBe(true);
    }
  }
});
