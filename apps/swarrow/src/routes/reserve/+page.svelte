<script lang="ts">
  import ArrowRight from "@lucide/svelte/icons/arrow-right";
  import CalendarDays from "@lucide/svelte/icons/calendar-days";
  import ClipboardCheck from "@lucide/svelte/icons/clipboard-check";
  import DoorOpen from "@lucide/svelte/icons/door-open";
  import {
    productJsonLd,
    products,
    site,
    siteName,
  } from "$lib/swarrow/content";
  import InquiryForm from "$lib/swarrow/InquiryForm.svelte";
  import LayeredSecurity from "$lib/swarrow/LayeredSecurity.svelte";
  import { vectaHref } from "$lib/swarrow/links";

  const product = products.find((p) => p.id === "reserve");
  if (!product) throw new Error("SwarrowReserve is missing");
  const title = `${product.name}｜自治体向け${product.category} | Swarrow`;
  const url = site + product.href;
  const image = site + product.ogImage.path;
  const features = [
    {
      icon: CalendarDays,
      title: "必要な時間をまとめて予約",
      body: "30分単位で受け付ける会議室も、利用時間を「2時間」にして開始時刻を選べば、まとめて申し込めます。",
    },
    {
      icon: DoorOpen,
      title: "部屋に合わせた受付条件",
      body: "施設の共通設定を使いながら、ホールだけは利用時間や料金を変えるなど、部屋ごとに条件を設定できます。",
    },
    {
      icon: ClipboardCheck,
      title: "即時確定と職員審査",
      body: "一般の先着予約は申込時に確定できます。減免の申請や学校施設の開放などは、職員が内容を確認して利用を許可します。",
    },
  ];
  const examples = [
    {
      name: "SwarrowChat",
      href: "/chat",
      heading: "チャットで空き時間を検索",
      text: "「土曜日に6人で卓球をしたい」と相談すると、種目と定員が合う施設の空き枠を案内します。選んだ場所と日時は申込画面に引き継ぎます。",
    },
    {
      name: "SwarrowPost",
      href: "/line",
      heading: "LINEから申込",
      text: "公式アカウントのリッチメニューに施設予約の入口を設置できます。トークでも、希望するエリアや設備に合う施設を探せます。",
    },
    {
      name: "SwarrowSite",
      href: "/cms",
      heading: "施設紹介と予約を連携",
      text: "施設紹介ページから予約カレンダーを開けます。記事に掲載した住所や駐車場などの情報を、空き枠の案内にも利用できます。",
    },
  ];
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
  {@html `<script type="application/ld+json">${JSON.stringify(productJsonLd("reserve"))}</script>`}
</svelte:head>

<main>
  <section class="hero" aria-labelledby="title">
    <img
      class="landscape"
      src="/reserve/center.jpg"
      width="1500"
      height="1049"
      alt=""
      fetchpriority="high"
    >
    <div class="wrap intro">
      <div class="copy">
        <h1 id="title">公共施設予約システム</h1>
        <p class="name">
          <img
            src="/swarrow/icon.png"
            width="120"
            height="120"
            alt=""
          >SwarrowReserve
        </p>
        <p class="lead">
          住民はスマートフォンで会議室や体育館の空き時間を選んで申し込めます。職員は予約台帳で受付から利用許可まで管理できます。
        </p>
      </div>
      <a
        href="/reserve/calendar.png"
        class="phone"
        data-image-preview
        aria-label="スマートフォンの予約画面を拡大"
      >
        <img
          src="/reserve/calendar.png"
          alt="中央交流センターの会議室で利用時間と開始時刻、料金を確認する予約画面"
          width="812"
          height="1920"
          fetchpriority="high"
        >
      </a>
    </div>
  </section>
  <section class="wrap section" aria-labelledby="conditions">
    <h2 id="conditions">施設ごとに受付条件を設定</h2>
    <div class="features">
      {#each features as feature (feature.title)}
        <div>
          <feature.icon
            size={38}
            strokeWidth={1.7}
            color="#087769"
            aria-hidden="true"
          />
          <h3>{feature.title}</h3>
          <p>{feature.body}</p>
        </div>
      {/each}
    </div>
  </section>
  <section class="soft section" aria-labelledby="calendar">
    <div class="wrap duo">
      <div>
        <h2 id="calendar">空き時間と料金を一目で確認</h2>
        <p>
          施設の予約ページは単独で公開できます。住民は月表示と週表示を切り替え、部屋ごとに空いている日時を比較できます。
        </p>
        <p>
          例えば、土曜日の午後に2時間使いたい場合、開始時刻を13時にすると、申込前に13時から15時までの料金の目安を確認できます。
        </p>
        <p>
          職員は予約の受付期間やキャンセル期限を設定し、抽選やキャンセル待ちにも対応できます。
        </p>
        <a
          class="more"
          href={vectaHref("https://www.vecta.co.jp/article/swarrowreserve-rooms-202612/")}
          >部屋ごとの設定例を見る <ArrowRight size={18} /></a
        >
      </div>
      <a
        class="screen"
        href="/reserve/rooms.png"
        data-image-preview
        aria-label="部屋ごとの空き状況と料金の画面を拡大"
      >
        <img
          src="/reserve/rooms.png"
          alt="第1会議室で1月16日の13時から15時までを選んだ例。料金の目安は1,000円"
          width="1152"
          height="1410"
          loading="lazy"
        >
      </a>
    </div>
  </section>
  <section class="section wrap" aria-labelledby="channels">
    <h2 id="channels">ホームページとLINEで同じ予約枠を案内</h2>
    <div class="channels">
      <div class="steps">
        {#each examples as example (example.href)}
          <div>
            <h3>{example.heading}</h3>
            <p>{example.text}</p>
            <a class="more" href={example.href}
              >{example.name} <ArrowRight size={16} /></a
            >
          </div>
        {/each}
      </div>
      <figure>
        <div class="screens">
          <a
            href="/reserve/swarrowreserve-chat.png"
            data-image-preview
            aria-label="チャットでの空き枠の案内を拡大"
          >
            <img
              src="/reserve/swarrowreserve-chat.png"
              alt="卓球ができる時間を聞くと、市民体育館の多目的コートの空き時間が3件表示される"
              width="390"
              height="844"
              loading="lazy"
            >
          </a>
          <a
            href="/reserve/swarrowreserve-application.png"
            data-image-preview
            aria-label="日時を引き継いだ申込画面を拡大"
          >
            <img
              src="/reserve/swarrowreserve-application.png"
              alt="チャットで選択した多目的コートと13時から15時までの日時が入力済みの申込画面"
              width="390"
              height="844"
              loading="lazy"
            >
          </a>
        </div>
        <figcaption>SwarrowChatで空き枠を選び、申込画面へ進む例</figcaption>
      </figure>
    </div>
  </section>
  <section class="soft" aria-labelledby="access">
    <img
      class="scenes"
      src="/reserve/facilities.jpg"
      width="1350"
      height="450"
      alt=""
      loading="lazy"
    >
    <div class="section wrap access">
      <h2 id="access">予約とスマートロックの連携を検証中</h2>
      <p>
        窓口での鍵の受け渡しを減らすため、施設の扉と予約を結び付ける仕組みを検証しています。入口のQRコードを読み取り、予約した人が解錠をリクエストすると、利用許可、対象の扉、予約時間や取消の有無を確認する設計です。
      </p>
      <figure>
        <picture>
          <source
            media="(max-width: 640px)"
            srcset="/reserve/swarrowreserve-access-mobile.png"
            width="704"
            height="456"
          >
          <img
            src="/reserve/swarrowreserve-access.png"
            alt="体育室の東側を10時から11時まで利用する例。開始前・取消後・終了時・終了後は入館不可、利用中のみ入館可"
            width="1616"
            height="318"
            loading="lazy"
          >
        </picture>
        <figcaption>職員が模擬予約で入館条件を確認する画面</figcaption>
      </figure>
    </div>
  </section>
  <LayeredSecurity />
  <InquiryForm product="reserve" />
</main>

<style>
  main {
    background: #fff;
    color: var(--sc-navy);
  }
  .wrap {
    width: min(88%, 1160px);
    margin-inline: auto;
  }
  .hero {
    position: relative;
    background: #f3faff;
    overflow: hidden;
  }
  .landscape {
    position: absolute;
    right: 0;
    top: 0;
    width: 69%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 67%;
    mask-image: linear-gradient(to right, transparent, #000 43%);
  }
  .intro {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    box-sizing: border-box;
    padding-block: clamp(2rem, 4vw, 4.5rem);
  }
  .copy {
    width: 54%;
  }
  h1,
  h2,
  h3,
  p,
  figure {
    margin: 0;
  }
  h1,
  h2,
  h3,
  .name {
    line-height: 1.45;
    font-weight: 800;
    text-wrap: balance;
    overflow-wrap: anywhere;
  }
  h1 {
    font-size: clamp(1.8rem, 3.7vw, 3.5rem);
    letter-spacing: -0.025em;
  }
  .name {
    color: var(--sc-navy);
    display: flex;
    gap: 0.28em;
    align-items: center;
    font-size: clamp(1.6rem, 3.5vw, 3.38rem);
    letter-spacing: -0.04em;
    margin: 0.22em 0 0.6em;
  }
  .name img {
    width: 1.15em;
    height: auto;
  }
  .lead {
    font-size: clamp(1rem, 1.45vw, 1.25rem);
    max-width: 22em;
    font-weight: 600;
    color: var(--sc-navy);
    line-height: 1.95;
  }
  .phone {
    display: block;
    width: clamp(184px, 16.7vw, 250px);
    margin-right: 5%;
    border-radius: clamp(24px, 2vw, 36px);
    border: 6px solid #0b2135;
    background: white;
    padding: 9px;
    box-shadow:
      0 24px 64px #07295047,
      0 3px 6px #06284048;
  }
  [data-image-preview] {
    cursor: zoom-in;
  }
  [data-image-preview] img,
  .access img {
    display: block;
    width: 100%;
    height: auto;
  }
  .section {
    padding-block: clamp(3.25rem, 6.4vw, 6.3rem);
  }
  h2 {
    font-size: clamp(1.55rem, 3vw, 2.45rem);
    letter-spacing: -0.02em;
  }
  h3 {
    font-size: clamp(1.125rem, 1.7vw, 1.4rem);
  }
  p {
    font-size: 1rem;
    color: var(--sc-text-secondary);
    line-height: 1.9;
  }
  .section p {
    margin-top: 0.8em;
  }
  .soft {
    background: #f0f8fc;
  }
  .features {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: clamp(1.3rem, 3.6vw, 3.5rem);
    margin-top: clamp(1.85rem, 3vw, 3rem);
  }
  .features h3 {
    margin-top: 0.65rem;
  }
  .duo,
  .channels {
    display: grid;
    grid-template-columns: 0.95fr 1.05fr;
    align-items: center;
    gap: clamp(2rem, 7vw, 7rem);
  }
  .screen {
    background: white;
    border-radius: 20px;
    padding: clamp(0.75rem, 2vw, 1.65rem);
    box-shadow: 0 12px 36px #09204510;
    max-width: 490px;
  }
  .duo p {
    margin-top: 1.25rem;
  }
  .more {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-weight: 700;
    color: #145caa;
    text-underline-offset: 4px;
    margin-top: 1rem;
  }
  .more:hover {
    text-decoration: underline;
  }
  .channels {
    margin-top: clamp(1.8rem, 4vw, 3.5rem);
    grid-template-columns: 0.9fr 1.1fr;
  }
  .steps > :where(div) + div {
    border-top: 1px solid var(--sc-border);
    padding-top: 1.4rem;
    margin-top: 1.4rem;
  }
  .steps .more {
    margin-top: 0.5em;
  }
  .screens {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 4%;
  }
  .screens img {
    border-radius: 14px;
    outline: 1px solid var(--sc-border);
    box-shadow: 0 8px 24px #082d5812;
  }
  figcaption {
    font-size: 0.9rem;
    color: var(--sc-text-secondary);
    text-align: center;
    margin-top: 1rem;
  }
  .scenes {
    display: block;
    width: 100%;
    height: clamp(155px, 21vw, 365px);
    object-fit: cover;
    object-position: 50% 64%;
  }
  .access {
    max-width: 820px;
  }
  .access figure {
    margin-top: 2rem;
  }
  .access picture {
    display: block;
    padding: 1rem;
    border: 1px solid #d3e3ef;
    border-radius: 14px;
    background: #f6f9fd;
  }
  @media (max-width: 800px) {
    .wrap {
      width: min(89%, 580px);
    }
    .intro {
      flex-direction: column;
      align-items: flex-start;
      padding-block: 2.25rem 1.5rem;
    }
    .copy {
      width: 100%;
    }
    .name {
      font-size: clamp(1.75rem, 6vw, 2.4rem);
    }
    .lead {
      max-width: 31em;
    }
    .landscape {
      width: 100%;
      top: auto;
      bottom: 0;
      height: 63%;
      object-position: 42% 60%;
      mask-image: linear-gradient(to bottom, transparent, #000 30%);
    }
    .phone {
      margin: 1.4rem 1% 0 auto;
      width: clamp(132px, 35vw, 178px);
      padding: 6px;
      border-radius: 20px;
      border-width: 4px;
    }
    .features,
    .duo,
    .channels {
      grid-template-columns: 1fr;
    }
    .features > div {
      display: grid;
      grid-template-columns: 36px 1fr;
      column-gap: 0.9rem;
      align-items: start;
    }
    .features :global(svg) {
      width: 32px;
      height: 32px;
    }
    .features h3 {
      margin: 0;
    }
    .features p {
      grid-column: 2;
      margin-top: 0.4rem;
    }
    .screen {
      margin-inline: auto;
    }
    .screens {
      gap: 10px;
    }
    .screens img {
      border-radius: 8px;
    }
    .scenes {
      height: auto;
    }
  }
  @media (max-width: 345px) {
    h1 {
      font-size: 1.57rem;
    }
    .name {
      font-size: 1.52rem;
    }
  }
</style>
