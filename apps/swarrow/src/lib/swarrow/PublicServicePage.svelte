<script lang="ts">
  import ArrowRight from "@lucide/svelte/icons/arrow-right";
  import type { Snippet } from "svelte";
  import { productJsonLd, products, site, siteName } from "./content";
  import InquiryForm from "./InquiryForm.svelte";
  import LayeredSecurity from "./LayeredSecurity.svelte";
  import { vectaHref } from "./links";

  type Shot = { src: string; alt: string; width: number; height: number };
  type Feature = {
    title: string;
    body: string;
    icon: typeof ArrowRight;
  };
  type Props = {
    id: "form" | "alert";
    lead: string;
    photo: Shot;
    phone: Shot;
    features: Feature[];
    staff: { title: string; text: Snippet; image: Shot; caption: string };
    resident: { title: string; text: Snippet; image: Shot; caption: string };
    article: string;
  };
  let { id, lead, photo, phone, features, staff, resident, article }: Props =
    $props();
  const product = $derived.by(() => {
    const item = products.find((p) => p.id === id);
    if (!item) throw new Error("Unknown product");
    return item;
  });
  const title = $derived(
    `${product.name}｜自治体向け${product.category} | Swarrow`,
  );
  const url = $derived(site + product.href);
  const image = $derived(site + product.ogImage.path);
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={product.metaDescription}>
  <link rel="canonical" href={url}>
  <meta name="robots" content="index,follow">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content={siteName}>
  <meta property="og:locale" content="ja_JP">
  <meta property="og:title" content={title}>
  <meta property="og:description" content={product.metaDescription}>
  <meta property="og:url" content={url}>
  <meta property="og:image" content={image}>
  <meta property="og:image:width" content={String(product.ogImage.width)}>
  <meta property="og:image:height" content={String(product.ogImage.height)}>
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content={title}>
  <meta name="twitter:description" content={product.metaDescription}>
  <meta name="twitter:image" content={image}>
  {@html `<script type="application/ld+json">${JSON.stringify(productJsonLd(id))}</script>`}
</svelte:head>

{#snippet screen(shot: Shot)}
  <a href={shot.src} data-image-preview aria-label={`${shot.alt}を拡大`}>
    <img
      src={shot.src}
      alt={shot.alt}
      width={shot.width}
      height={shot.height}
      loading="lazy"
      decoding="async"
    >
  </a>
{/snippet}

<main class:form={id === "form"}>
  <section class="hero" aria-labelledby="service-title">
    <img
      class="landscape"
      src={photo.src}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      fetchpriority="high"
    >
    <div class="wrap intro">
      <div class="copy">
        <h1 id="service-title">{product.category}</h1>
        <p class="brand">
          <img src="/swarrow/icon.png" alt="" width="120" height="120">
          {product.name}
        </p>
        <p class="lead">{lead}</p>
      </div>
      <a
        href={phone.src}
        class="phone"
        aria-label={`${phone.alt}を拡大`}
        data-image-preview
      >
        <img
          src={phone.src}
          alt={phone.alt}
          width={phone.width}
          height={phone.height}
          fetchpriority="high"
        >
      </a>
    </div>
  </section>
  <section class="wrap block features" aria-label="主な機能">
    {#each features as feature (feature.title)}
      <div>
        <feature.icon
          size={36}
          strokeWidth={1.7}
          color="var(--accent)"
          aria-hidden="true"
        />
        <h2>{feature.title}</h2>
        <p>{feature.body}</p>
      </div>
    {/each}
  </section>
  <section class="tint block">
    <div class="wrap staff">
      <div class="prose">
        <h2>{staff.title}</h2>
        {@render staff.text()}
      </div>
      <figure>
        {@render screen(staff.image)}
        <figcaption>{staff.caption}</figcaption>
      </figure>
    </div>
  </section>
  <section class="wrap block resident">
    <div class="prose">
      <h2>{resident.title}</h2>
      {@render resident.text()}
      <a class="report" href={vectaHref(article)}
        >{product.name}の開発記事 <ArrowRight size={18} aria-hidden="true" /></a
      >
    </div>
    <figure>
      {#if id === "form"}
        <div class="pair">
          {@render screen(resident.image)}{@render screen(phone)}
        </div>
      {:else}
        {@render screen(resident.image)}
      {/if}
      <figcaption>{resident.caption}</figcaption>
    </figure>
  </section>
  <LayeredSecurity />
  <InquiryForm product={id} />
</main>
<style>
  main {
    --accent: #1e5caa;
    --surface: #eff6ff;
    background: #fff;
    color: var(--sc-navy);
  }
  .form {
    --accent: #086b61;
    --surface: #edf9f6;
  }
  .wrap {
    width: min(88%, 1160px);
    margin-inline: auto;
  }
  h1,
  h2,
  p,
  figure {
    margin: 0;
  }
  h1,
  h2,
  .brand {
    font-weight: 800;
    line-height: 1.45;
    letter-spacing: -0.025em;
    text-wrap: balance;
  }
  h1 {
    font-size: clamp(1.85rem, 3.7vw, 3.5rem);
  }
  h2 {
    font-size: clamp(1.55rem, 2.65vw, 2.2rem);
  }
  .hero {
    position: relative;
    overflow: hidden;
    background: var(--surface);
  }
  .landscape {
    position: absolute;
    top: 0;
    right: 0;
    width: 65%;
    height: 100%;
    object-fit: cover;
    object-position: 22% 55%;
    mask-image: linear-gradient(to right, transparent, #0002 12%, #000 51%);
  }
  .form .landscape {
    object-position: 55% 60%;
  }
  .intro {
    position: relative;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-block: clamp(2.25rem, 4vw, 4.5rem);
  }
  .copy {
    width: 51%;
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 0.28em;
    font-size: clamp(1.65rem, 3.5vw, 3.38rem);
    letter-spacing: -0.04em;
    margin: 0.2em 0 0.55em;
  }
  .brand img {
    width: 1.15em;
    height: auto;
  }
  .lead {
    max-width: 22em;
    font-size: clamp(1rem, 1.45vw, 1.25rem);
    font-weight: 600;
    line-height: 1.95;
  }
  [data-image-preview] {
    display: block;
    cursor: zoom-in;
  }
  [data-image-preview] img {
    display: block;
    height: auto;
    width: 100%;
  }
  .phone {
    width: clamp(184px, 17.6vw, 254px);
    margin-right: 6%;
    padding: 8px;
    border-radius: clamp(22px, 2vw, 32px);
    border: 6px solid #0a213b;
    background: #fff;
    box-shadow: 0 21px 46px #0920454d;
  }
  .phone img {
    border-radius: 10px;
  }
  .block {
    padding-block: clamp(3.25rem, 6vw, 6rem);
  }
  .block :global(p) {
    color: var(--sc-text-secondary);
    margin: 1.1em 0 0;
    line-height: 1.95;
  }
  .prose :global(a) {
    font-weight: 700;
    color: var(--accent);
    text-decoration: underline;
    text-underline-offset: 4px;
  }
  .features {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: clamp(1.5rem, 3.5vw, 3.5rem);
  }
  .features h2 {
    font-size: clamp(1.15rem, 1.7vw, 1.4rem);
    margin-top: 0.7rem;
  }
  .features p {
    margin-top: 0.7rem;
  }
  .tint {
    background: var(--surface);
  }
  .staff,
  .resident {
    display: grid;
    align-items: center;
    gap: clamp(2rem, 5vw, 5rem);
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.55fr);
  }
  .resident {
    grid-template-columns: minmax(0, 1.18fr) minmax(0, 1fr);
  }
  .resident figure {
    grid-row: 1;
    grid-column: 1;
  }
  .pair {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 4%;
  }
  figure a {
    overflow: hidden;
    border-radius: 14px;
    border: 1px solid #d5dfeb;
    box-shadow: 0 8px 24px #09204510;
  }
  figcaption {
    text-align: center;
    font-size: 0.9rem;
    margin-top: 1rem;
    line-height: 1.65;
    color: var(--sc-text-secondary);
  }
  .report {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-top: 1.6rem;
  }
  @media (max-width: 800px) {
    .wrap {
      width: min(89%, 580px);
    }
    .intro {
      flex-direction: column;
      align-items: flex-start;
      padding-block: 2rem 1.5rem;
    }
    .copy {
      width: 100%;
    }
    .lead {
      max-width: 32em;
    }
    .landscape {
      top: auto;
      bottom: 0;
      height: 58%;
      width: 100%;
      mask-image: linear-gradient(to bottom, transparent, #000 27%);
    }
    .phone {
      margin: 1.6rem 1% 0 auto;
      width: clamp(142px, 37vw, 178px);
      padding: 5px;
      border-radius: 20px;
      border-width: 4px;
    }
    .features,
    .staff,
    .resident {
      grid-template-columns: 1fr;
    }
    .features > div {
      display: grid;
      grid-template-columns: 32px 1fr;
      gap: 0.2rem 1rem;
    }
    .features h2 {
      margin-top: 0;
    }
    .features p {
      grid-column: 2;
      margin-top: 0.25rem;
    }
    .resident figure {
      grid-row: auto;
    }
    .pair {
      gap: 10px;
    }
    figure a {
      border-radius: 8px;
    }
  }
  @media (max-width: 375px) {
    h1 {
      font-size: 1.5rem;
    }
  }
</style>
