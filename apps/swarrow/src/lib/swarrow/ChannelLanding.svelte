<script lang="ts">
  import { inquiryProducts } from "@vecta/site-content/inquiries";
  import AccessibilityBadge from "./AccessibilityBadge.svelte";
  import CmsDetails from "./CmsDetails.svelte";
  import CmsFaq from "./CmsFaq.svelte";
  import { site, siteName } from "./content";
  import FeatureIllustration from "./FeatureIllustration.svelte";
  import InquiryForm from "./InquiryForm.svelte";
  import LayeredSecurity from "./LayeredSecurity.svelte";
  import { type LandingId, landingPages } from "./landingPages";

  let { product }: { product: LandingId } = $props();
  const content = $derived(landingPages[product]);
  const canonical = $derived(`${site}/${product}`);
  const structuredData = $derived({
    "@context": "https://schema.org",
    "@type": "Service",
    name: inquiryProducts[product],
    serviceType: content.title,
    description: content.lead,
    url: canonical,
    provider: {
      "@type": "Organization",
      name: "株式会社Vecta",
      url: "https://www.vecta.co.jp/",
    },
    audience: { "@type": "Audience", audienceType: "自治体" },
  });
</script>

<svelte:head>
  <title>{content.pageTitle}</title>
  <meta name="description" content={content.lead}>
  <meta name="robots" content="index,follow">
  <meta name="theme-color" content="#ffffff">
  <link rel="canonical" href={canonical}>
  <meta property="og:type" content="website">
  <meta property="og:site_name" content={siteName}>
  <meta property="og:locale" content="ja_JP">
  <meta property="og:title" content={content.pageTitle}>
  <meta property="og:description" content={content.lead}>
  <meta property="og:url" content={canonical}>
  <meta property="og:image" content={`${site}${content.image}`}>
  <meta property="og:image:width" content={String(content.imageWidth)}>
  <meta property="og:image:height" content={String(content.imageHeight)}>
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content={content.pageTitle}>
  <meta name="twitter:description" content={content.lead}>
  <meta name="twitter:image" content={`${site}${content.image}`}>
  {@html `<script type="application/ld+json">${JSON.stringify(structuredData)}</script>`}
</svelte:head>

<main class="channel-page" class:cms={product === "cms"}>
  <section class="hero" aria-labelledby="page-title">
    <picture class="hero-background">
      <source media="(max-width: 860px)" srcset={content.heroBackgroundMobile}>
      <img
        src={content.heroBackground}
        alt=""
        width="1942"
        height="809"
        fetchpriority="high"
      >
    </picture>
    <div class="container hero-grid">
      <div class="hero-copy">
        <h1 id="page-title">{content.title}</h1>
        <p class="product-name">
          <img src="/swarrow/icon.png" alt="" width="120" height="120">
          {inquiryProducts[product]}
        </p>
        <p class="lead">{content.lead}</p>
      </div>
      <figure class="hero-media">
        <a
          class="device-link"
          href={content.heroImage}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${inquiryProducts[product]}の画面イメージを拡大して見る`}
        >
          <img
            class="device-image"
            src={content.heroImage}
            alt={content.heroImageAlt}
            width="1536"
            height="1024"
            fetchpriority="high"
          >
        </a>
        {#if product === "cms"}
          <AccessibilityBadge />
        {:else}
          <figcaption>{content.caption}</figcaption>
        {/if}
      </figure>
    </div>
  </section>

  <section class="features" aria-labelledby="features-title">
    <div class="container">
      <h2 id="features-title">{content.featureTitle}</h2>
      <div class="feature-grid">
        {#each content.features as feature (feature.title)}
          <article>
            <div class="feature-image">
              <FeatureIllustration kind={feature.icon} />
            </div>
            <div class="feature-copy">
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
            </div>
          </article>
        {/each}
      </div>
    </div>
  </section>

  {#if product === "cms"}
    <CmsDetails />
  {:else}
    <section class="menu-section container" aria-labelledby="menu-title">
      <h2 id="menu-title">リッチメニューを職員が編集</h2>
      <p class="workflow-lead">
        画面上でタップする範囲と動作を設定し、住民がよく使う手続きや情報への入り口を整理します。
      </p>
      <figure class="menu-screen">
        <a
          class="screen-link"
          href="/line/rich-menu.jpg"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="リッチメニュー編集画面を拡大して見る"
        >
          <img
            src="/line/rich-menu.jpg"
            alt="タップ範囲の配置と、選んだ領域の表示名・動作を設定するリッチメニュー編集画面"
            width="1248"
            height="850"
            loading="lazy"
          >
        </a>
        <figcaption>リッチメニュー編集画面の表示例</figcaption>
      </figure>
    </section>
  {/if}
  <section class="workflow container" aria-labelledby="workflow-title">
    <h2 id="workflow-title">{content.flowTitle}</h2>
    <p class="workflow-lead">{content.flowBody}</p>
    <ol class="stages">
      {#each content.stages as stage (stage)}
        <li><span>{stage}</span></li>
      {/each}
    </ol>
    <p class="related"><a href="/chat">SwarrowChatの機能を見る</a></p>
  </section>
  {#if product === "cms"}
    <CmsFaq />
  {/if}
  <LayeredSecurity />
  <InquiryForm {product} />
</main>

<style>
  .channel-page {
    background: #fff;
    color: var(--sc-navy);
  }
  .cms {
    --cms-gutter: clamp(1.25rem, 5vw, 6rem);
    --cms-content-width: min(70rem, calc(100% - var(--cms-gutter) * 2));
    --cms-copy-width: 48rem;
    --cms-section-space: clamp(2.75rem, 6.5vw, 6rem);
  }
  .container {
    width: min(1360px, calc(100% - 96px));
    margin-inline: auto;
  }
  .hero {
    position: relative;
    overflow: hidden;
  }
  .hero-background,
  .hero-background img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }
  .hero-background img {
    object-fit: cover;
    object-position: center;
  }
  .hero-background::after {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(
      ellipse at 18% 45%,
      rgba(255, 255, 255, 0.92),
      rgba(255, 255, 255, 0.65) 28%,
      transparent 65%
    );
  }
  .hero-grid {
    position: relative;
    display: grid;
    grid-template-columns: 0.86fr 1.3fr;
    align-items: center;
    min-height: clamp(500px, 39.88vw, 766px);
    gap: 16px;
  }
  .hero-copy {
    position: relative;
    z-index: 1;
    align-self: center;
    padding-bottom: 24px;
  }
  h1,
  h2,
  h3,
  p,
  figure {
    margin: 0;
  }
  h1 {
    font-size: clamp(26px, 2.7vw, 54px);
    line-height: 1.5;
    letter-spacing: -0.035em;
    font-weight: 800;
  }
  .lead {
    font-size: clamp(18px, 1.65vw, 24px);
    line-height: 1.9;
    margin-top: 24px;
    max-width: 490px;
    font-weight: 500;
  }
  .hero-media {
    min-width: 0;
  }
  .device-link {
    display: block;
  }
  .device-image {
    display: block;
    width: 100%;
    height: auto;
  }
  figcaption {
    text-align: center;
    font-size: 15px;
    margin-top: 12px;
  }
  .product-name {
    display: flex;
    align-items: center;
    gap: 16px;
    font-size: clamp(35px, 4.1vw, 60px);
    font-weight: 800;
    letter-spacing: -0.035em;
    line-height: 1.2;
    margin-top: 20px;
    white-space: nowrap;
  }
  .product-name img {
    width: clamp(44px, 5vw, 76px);
    height: auto;
    flex-shrink: 0;
  }
  .cms .lead {
    font-size: clamp(18px, 1.5vw, 22px);
  }
  .cms .hero-background img {
    opacity: 0.72;
    filter: saturate(0.7);
  }
  .cms .hero-media {
    display: grid;
    grid-template-columns: minmax(0, 1fr) clamp(206px, 16.5vw, 240px);
    align-items: start;
    column-gap: 12px;
    container-type: inline-size;
  }
  .cms .device-link {
    grid-column: 1 / -1;
  }
  @media (min-width: 861px) {
    .cms .device-link {
      margin-block-start: clamp(32px, 4vw, 64px);
    }
    .cms .hero-media {
      padding-block-end: 12px;
    }
  }
  .screen-link {
    display: block;
    border: 1px solid #c7d3df;
    border-radius: 6px;
    overflow: hidden;
    box-shadow: 0 7px 24px rgba(9, 32, 69, 0.1);
  }
  .features {
    background: var(--sc-bg-light);
    padding-block: 48px 56px;
  }
  .channel-page:not(.cms) .features {
    background: #f0faf4;
  }
  h2 {
    border-left: 7px solid var(--sc-blue);
    padding-left: 22px;
    font-size: clamp(26px, 2.8vw, 39px);
    font-weight: 800;
    line-height: 1.55;
    letter-spacing: -0.025em;
  }
  .feature-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 42px;
    margin-top: 40px;
  }
  article {
    min-width: 0;
    text-align: left;
  }
  .feature-image {
    width: 130px;
    margin-bottom: 18px;
  }
  h3 {
    font-size: clamp(22px, 2vw, 28px);
    line-height: 1.55;
    font-weight: 750;
    letter-spacing: -0.025em;
  }
  .feature-copy p {
    font-size: 18px;
    line-height: 1.9;
    margin-top: 12px;
  }
  .cms article {
    display: flex;
    flex-direction: column;
    gap: 16px;
    align-items: start;
  }
  .cms .feature-image {
    width: 84px;
    flex: 0 0 auto;
    margin: 0;
  }
  .cms h3 {
    font-size: 23px;
  }
  .cms .feature-grid {
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
    gap: clamp(2rem, 4vw, 3.5rem);
  }
  .cms .feature-copy p {
    font-size: 16px;
  }
  .workflow {
    padding-block: 56px 46px;
  }
  .workflow-lead {
    font-size: 19px;
    line-height: 1.9;
    margin: 20px 0 0 29px;
    max-width: 1080px;
  }
  .stages {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 8px;
    list-style: none;
    padding: 0;
    margin: 34px 29px 0;
  }
  .stages li {
    background: #e1f2fc;
    padding: 14px 12px;
    clip-path: polygon(
      0 0,
      calc(100% - 18px) 0,
      100% 50%,
      calc(100% - 18px) 100%,
      0 100%,
      18px 50%
    );
    font-size: 24px;
    font-weight: 700;
    text-align: center;
  }
  .stages li:first-child {
    clip-path: polygon(
      0 0,
      calc(100% - 18px) 0,
      100% 50%,
      calc(100% - 18px) 100%,
      0 100%
    );
  }
  .stages li:last-child {
    background: #e5f4df;
    color: #35632b;
  }
  .related {
    text-align: center;
    margin-top: 32px;
    font-size: 19px;
  }
  .related a {
    color: var(--sc-blue);
    text-decoration: underline;
    text-underline-offset: 5px;
  }
  .channel-page :global(.inquiry) {
    border-top: 1px solid var(--sc-border);
  }
  .menu-section {
    padding-block: 52px 20px;
  }
  .menu-screen {
    max-width: 1120px;
    margin: 32px auto 0;
  }
  .menu-screen img {
    display: block;
    width: 100%;
    height: auto;
  }
  @media (max-width: 1150px) and (min-width: 861px) {
    .container {
      width: calc(100% - 64px);
    }
    .cms article {
      flex-direction: column;
    }
    .cms .feature-image {
      flex-basis: auto;
    }
    .product-name {
      gap: 8px;
    }
    .product-name img {
      width: 60px;
      height: 60px;
    }
  }
  @media (max-width: 860px) {
    .hero-background::after {
      background: linear-gradient(
        to bottom,
        rgba(255, 255, 255, 0.15),
        rgba(255, 255, 255, 0.7) 37%,
        transparent 66%
      );
    }
    .hero-background img {
      object-position: center bottom;
    }
    .container {
      width: calc(100% - 40px);
    }
    .hero-grid {
      display: flex;
      flex-direction: column;
      align-items: stretch;
      gap: 14px;
      min-height: 0;
      padding-block: 30px 24px;
    }
    .hero-copy {
      padding-bottom: 0;
      text-align: center;
      align-self: stretch;
    }
    h1 {
      font-size: clamp(24px, 6.2vw, 38px);
    }
    .lead,
    .cms .lead {
      font-size: 16px;
      margin-top: 16px;
      max-width: 650px;
      line-height: 1.85;
    }
    .cms .lead {
      margin-inline: auto;
    }
    .hero-media {
      width: calc(100% + 24px);
      max-width: 720px;
      margin-inline: -12px;
    }
    .cms .hero-media {
      margin-inline: auto;
      width: 100%;
      grid-template-columns: minmax(0, 1fr) clamp(160px, 49vw, 214px);
    }
    figcaption {
      font-size: 13px;
      margin-top: 10px;
    }
    .product-name {
      justify-content: center;
      font-size: clamp(35px, 9vw, 58px);
      margin-top: 14px;
      gap: 12px;
    }
    .product-name img {
      width: 56px;
      height: 56px;
    }
    .features {
      padding-block: 34px 36px;
    }
    h2 {
      font-size: clamp(24px, 6.1vw, 34px);
      border-width: 5px;
      padding-left: 15px;
    }
    .feature-grid,
    .cms .feature-grid {
      grid-template-columns: 1fr;
      gap: 30px;
      margin-top: 30px;
    }
    article,
    .cms article {
      display: flex;
      flex-direction: row;
      text-align: left;
      align-items: start;
      gap: 16px;
    }
    .feature-image,
    .cms .feature-image {
      width: 84px;
      flex: 0 0 84px;
      margin: 0;
    }
    h3,
    .cms h3 {
      font-size: 21px;
    }
    .feature-copy p,
    .cms .feature-copy p {
      font-size: 16px;
      margin-top: 8px;
      line-height: 1.85;
    }
    .workflow {
      padding-block: 36px;
    }
    .workflow-lead {
      font-size: 17px;
      margin: 18px 0 0;
    }
    .stages {
      grid-template-columns: 1fr;
      gap: 8px;
      margin: 28px 0 0;
    }
    .stages li,
    .stages li:first-child {
      clip-path: none;
      font-size: 21px;
      padding-block: 12px;
    }
    .menu-section {
      padding-block: 36px 0;
    }
    .menu-screen {
      margin-top: 24px;
    }
    .related {
      font-size: 17px;
      margin-top: 28px;
    }
  }
  .cms .features > .container,
  .cms .workflow {
    width: var(--cms-content-width);
  }
  .cms .features,
  .cms .workflow {
    padding-block: var(--cms-section-space);
  }
  .cms .workflow-lead {
    max-width: var(--cms-copy-width);
    margin: 24px 0 0;
  }
  .cms .stages {
    margin-inline: 0;
  }
</style>
