import { productLinks } from "@vecta/site-content/inquiries";
/// <reference types="bun" />
// cspell:ignore googletagmanager

import { describe, expect, test } from "bun:test";
import {
  callCustomerSuccessIntro,
  callCustomerSuccessSteps,
  callFeatureCopy,
  chatCustomerSuccessIntro,
  chatCustomerSuccessSteps,
  chatFeatureCopy,
  chatNews,
  downloadCtaLabel,
  heroCopy,
  jsonLd,
  news,
  pageDescription,
  pageTitle,
  productJsonLd,
  products,
  sharedKnowledge,
  showCaseStudies,
  site,
  siteName,
  topDownloadCta,
} from "../../src/lib/swarrow/content";

describe("Swarrow product content", () => {
  test("keeps Call-only articles out of the Chat news feed", () => {
    expect(news.some((item) => item.products.includes("call"))).toBe(true);
    expect(chatNews.length).toBeGreaterThan(0);
    expect(chatNews.every((item) => item.products.includes("chat"))).toBe(true);
    expect(chatNews.length).toBeLessThan(news.length);
  });

  test("defines seven equally addressable products", () => {
    expect(site).toBe("https://swarrow.com");
    expect(siteName).toBe("Swarrow");
    expect(products.map(({ id }) => id)).toEqual([
      "chat",
      "cms",
      "line",
      "call",
      "form",
      "reserve",
      "alert",
    ]);
    expect(products.map(({ name }) => name)).toEqual([
      "SwarrowChat",
      "SwarrowSite",
      "SwarrowPost",
      "SwarrowCall",
      "SwarrowForm",
      "SwarrowReserve",
      "SwarrowAlert",
    ]);
    expect(products.map(({ href }) => href)).toEqual([
      "/chat",
      "/cms",
      "/line",
      "/call",
      "/form",
      "/reserve",
      "/alert",
    ]);
    expect(products.every(({ benefit }) => benefit.length > 0)).toBe(true);
    expect(
      products.every(
        ({ metaDescription }) =>
          metaDescription.length >= 70 && metaDescription.length <= 120,
      ),
    ).toBe(true);
    expect(
      products.every(
        ({ backgroundIcon }) => backgroundIcon === "/swarrow/icon.png",
      ),
    ).toBe(true);
    expect(products.every(({ icon }) => icon === "/swarrow/icon.png")).toBe(
      true,
    );
  });

  test("states independent adoption and the shared knowledge value", () => {
    expect(sharedKnowledge.adoption).toContain("単独");
    expect(sharedKnowledge.adoption).toContain("組み合わせ");
    expect(sharedKnowledge.description).toContain("1つの知識基盤");
    expect(sharedKnowledge.description).toContain("SwarrowChat");
    expect(sharedKnowledge.description).toContain("SwarrowCall");
  });

  test("uses a concrete homepage heading without supporting slogans", () => {
    expect(heroCopy.title).toBe("自治体向けAIサービス");
  });

  test("avoids unsupported guarantees and case-specific conditions", () => {
    const publicCopy = JSON.stringify({
      heroCopy,
      pageDescription,
      products,
      sharedKnowledge,
      chatFeatureCopy,
      callFeatureCopy,
      chatCustomerSuccessSteps,
      callCustomerSuccessSteps,
      chatCustomerSuccessIntro,
      callCustomerSuccessIntro,
      topDownloadCta,
    });
    expect(publicCopy).not.toMatch(
      /半減|70%削減|100%|最高精度|No\.?1|どの自治体でも|正確性を保証|回答を保証|誤回答はありません|ハルシネーションゼロ|どんな質問にも|他社より正確|100問|月次|都城市/,
    );
  });

  test("keeps fictional case studies unpublished", () => {
    expect(showCaseStudies).toBe(false);
  });
});

describe("seven-product search model", () => {
  test("uses one accurate title and description", () => {
    expect(pageTitle).toBe(
      "Swarrow｜自治体向けAIチャット・CMS・LINE運用・AI電話・電子申請・施設予約・防災",
    );
    for (const phrase of [
      "SwarrowChat",
      "SwarrowSite",
      "SwarrowPost",
      "SwarrowCall",
      "SwarrowForm",
      "SwarrowReserve",
      "SwarrowAlert",
      "CMS",
      "LINE",
      "ホームページ",
      "電話",
    ]) {
      expect(pageDescription).toContain(phrase);
    }
    expect(pageDescription).not.toMatch(/半減|70%削減|100%/);
  });

  test("describes the site and seven visible services in one graph", () => {
    const graph = jsonLd["@graph"] as readonly Record<string, unknown>[];
    expect(
      graph.filter((item) => item["@type"] === "Organization"),
    ).toHaveLength(1);
    expect(graph.filter((item) => item["@type"] === "WebSite")).toHaveLength(1);

    const services = graph.filter((item) => item["@type"] === "Service");
    expect(services).toHaveLength(7);
    expect(services.map((item) => item["@id"])).toEqual([
      "https://swarrow.com/#swarrow-chat",
      "https://swarrow.com/#swarrow-cms",
      "https://swarrow.com/#swarrow-line",
      "https://swarrow.com/#swarrow-call",
      "https://swarrow.com/#swarrow-form",
      "https://swarrow.com/#swarrow-reserve",
      "https://swarrow.com/#swarrow-alert",
    ]);
    expect(services.map((item) => item.name)).toEqual([
      "SwarrowChat",
      "SwarrowSite",
      "SwarrowPost",
      "SwarrowCall",
      "SwarrowForm",
      "SwarrowReserve",
      "SwarrowAlert",
    ]);
    expect(services.map((item) => item.url)).toEqual([
      "https://swarrow.com/chat",
      "https://swarrow.com/cms",
      "https://swarrow.com/line",
      "https://swarrow.com/call",
      "https://swarrow.com/form",
      "https://swarrow.com/reserve",
      "https://swarrow.com/alert",
    ]);
    expect(
      services.every(
        (item) =>
          (item.provider as Record<string, unknown>)["@id"] ===
          "https://swarrow.com/#organization",
      ),
    ).toBe(true);
  });

  test("provides a single-service graph per product page", () => {
    for (const productId of ["chat", "call"] as const) {
      const graph = productJsonLd(productId)["@graph"] as readonly Record<
        string,
        unknown
      >[];
      expect(
        graph.filter((item) => item["@type"] === "Organization"),
      ).toHaveLength(1);
      expect(graph.filter((item) => item["@type"] === "WebSite")).toHaveLength(
        0,
      );

      const services = graph.filter((item) => item["@type"] === "Service");
      expect(services).toHaveLength(1);
      expect(services[0]?.["@id"]).toBe(
        `https://swarrow.com/#swarrow-${productId}`,
      );
      expect((services[0]?.provider as Record<string, unknown>)["@id"]).toBe(
        "https://swarrow.com/#organization",
      );
    }
  });

  test("lists each product once in the shared navigation", () => {
    expect(productLinks.map((link) => [link.href, link.label])).toEqual(
      products.map((product) => [product.href, product.name]),
    );
  });

  test("provides per-product feature copy and customer success steps", () => {
    expect(chatFeatureCopy.titleLabel).toBe(
      "自治体ホームページ AIチャットボット",
    );
    expect(callFeatureCopy.titleLabel).toBe("自治体AIコールセンター");
    expect(chatCustomerSuccessSteps).toHaveLength(3);
    expect(callCustomerSuccessSteps).toHaveLength(3);
    expect(chatCustomerSuccessSteps[0]?.body).toContain("SwarrowChat");
    expect(callCustomerSuccessSteps[0]?.body).toContain("SwarrowCall");
  });

  test("provides a shared download CTA label and copy used on every page", () => {
    expect(downloadCtaLabel.length).toBeGreaterThan(0);
    expect(topDownloadCta.heading.length).toBeGreaterThan(0);
    expect(topDownloadCta.sub.length).toBeGreaterThan(0);
  });

  test("provides per-product customer success intro copy", () => {
    expect(chatCustomerSuccessIntro.lead.length).toBeGreaterThan(0);
    expect(chatCustomerSuccessIntro.body).toContain("SwarrowChat");
    expect(callCustomerSuccessIntro.body).toContain("SwarrowCall");
  });
});

describe("Google Analytics app shell", () => {
  test("initializes one tag only for a valid public Measurement ID", async () => {
    const appHtml = await Bun.file("src/app.html").text();

    expect(appHtml).toContain(
      'data-ga-measurement-id="%sveltekit.env.PUBLIC_GA_MEASUREMENT_ID%"',
    );
    expect(appHtml).toContain("document.currentScript?.getAttribute(");
    expect(appHtml).toContain("/^G-[A-Z0-9]+$/.test(measurementId)");
    expect(appHtml).toMatch(/gtag\((["'])config\1, measurementId\)/);
    expect(
      appHtml.match(/googletagmanager\.com\/gtag\/js\?id=/g) ?? [],
    ).toHaveLength(1);
  });
});
