<script lang="ts">
  import catalog from "$lib/swarrow/checkCatalog.json";
  import { site, siteName } from "$lib/swarrow/content";

  const title = "チェック項目と確認方法 | SwarrowSite";
  const description =
    "SwarrowSiteの公開前チェック13種類と、職員が確認するJIS・WCAGの基準、任意のAI文章チェックを一覧でご案内します。確認内容・理由・対応方法・公式出典を確認できます。";
  let kind = $state("all");
  let query = $state("");
  let profile = $state("jis2016");
  const normalize = (value: string) => value.normalize("NFKC").toLowerCase();
  const matches = (values: string[]) =>
    normalize(values.join(" ")).includes(normalize(query.trim()));
  const automatic = $derived(
    catalog.automatic_checks.filter((item) =>
      matches([
        item.id,
        item.title,
        item.category,
        item.method,
        item.reason,
        item.fix,
      ]),
    ),
  );
  const standards = $derived(
    catalog.criteria.filter(
      (item) =>
        (profile === "jis2016"
          ? item.introduced === "2.0"
          : item.id !== "4.1.1") &&
        matches([item.id, item.title, item.method, item.notes]),
    ),
  );
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description}>
  <link rel="canonical" href={`${site}/cms/checks`}>
  <meta name="robots" content="index,follow">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content={siteName}>
  <meta property="og:title" content={title}>
  <meta property="og:description" content={description}>
  <meta property="og:url" content={`${site}/cms/checks`}>
  <meta property="og:image" content={`${site}/cms/management.jpg`}>
  <meta name="twitter:card" content="summary_large_image">
</svelte:head>

<main class="catalog-page">
  <header class="catalog-heading">
    <a href="/cms#site-accessibility-title">SwarrowSiteの紹介へ戻る</a>
    <h1>チェック項目と確認方法</h1>
    <p>
      現在の自動チェックと、職員が確認する基準、任意のAI文章チェックをご案内します。
    </p>
  </header>
  <div class="filters">
    <label
      >チェック項目を検索<input
        bind:value={query}
        placeholder="画像、表、見出し、1.1.1"
      ></label
    >
    <label
      >表示する内容
      <select bind:value={kind}>
        <option value="all">すべて</option>
        <option value="automatic">現在の自動チェック</option>
        <option value="standards">職員による確認</option>
        <option value="ai">AI文章チェック</option>
      </select>
    </label>
  </div>
  {#if kind === "all" || kind === "automatic"}
    <section aria-labelledby="automatic-title">
      <h2 id="automatic-title">現在の自動チェック</h2>
      <p>
        原稿の内容に該当する項目を確認します。画像説明や表の意味が適切かどうかは、職員による確認が必要です。
      </p>
      <output aria-live="polite"
        >{automatic.length}
        / {catalog.automatic_checks.length}種類を表示</output
      >
      <div class="check-list">
        {#each automatic as item (item.id)}
          <details class="check-row">
            <summary>
              <span>{item.title}</span
              ><small class="badge">{item.category}</small>
            </summary>
            <div class="check-body">
              <p>{item.method}</p>
              <dl>
                <dt>確認する理由</dt>
                <dd>{item.reason}</dd>
                <dt>指摘される例</dt>
                <dd>{item.example}</dd>
                <dt>対応方法</dt>
                <dd>{item.fix}</dd>
                <dt>結果の表示</dt>
                <dd>{item.result}</dd>
                {#if item.criteria.length}
                  <dt>関連する基準</dt>
                  <dd>
                    {item.criteria.join(" / ")}。これらは基準の一部を補助する確認です。
                  </dd>
                {/if}
              </dl>
            </div>
          </details>
        {/each}
      </div>
      {#if !automatic.length}
        <p class="empty">
          一致するチェック項目はありません。検索語を変えてください。
        </p>
      {/if}
    </section>
  {/if}
  {#if kind === "all" || kind === "standards"}
    <section aria-labelledby="standards-title">
      <h2 id="standards-title">職員が確認する基準と方法</h2>
      <p>
        基準全体の合否を自動で判定する一覧ではありません。内容・操作・読み上げ等を確認し、適用条件と結果を記録します。
      </p>
      <label class="profile"
        >確認する基準
        <select bind:value={profile}>
          <option value="jis2016">JIS X 8341-3:2016 A・AA（38項目）</option>
          <option value="wcag22">WCAG 2.2 A・AA（55項目）</option>
        </select>
      </label>
      <output aria-live="polite">{standards.length}項目を表示</output>
      <div class="check-list">
        {#each standards as item (item.id)}
          <details class="check-row">
            <summary>
              <span>{item.id} {item.title}</span
              ><small class="badge">{item.level}</small>
            </summary>
            <div class="check-body">
              <p>{item.method}</p>
              <dl>
                <dt>確認時の注意点</dt>
                <dd>{item.notes}</dd>
                <dt>記録する内容</dt>
                <dd>{item.evidence}</dd>
              </dl>
              <p class="links">
                <a href={item.normative_url} target="_blank" rel="noreferrer"
                  >W3Cの達成基準</a
                ><a
                  href={item.understanding_url}
                  target="_blank"
                  rel="noreferrer"
                  >確認方法の解説</a
                >
              </p>
            </div>
          </details>
        {/each}
      </div>
      {#if !standards.length}
        <p class="empty">
          一致する基準はありません。検索語や基準の種類を変えてください。
        </p>
      {/if}
    </section>
  {/if}
  {#if kind === "all" || kind === "ai"}
    <section aria-labelledby="ai-title">
      <h2 id="ai-title">任意のAI文章チェック</h2>
      <span class="badge">{catalog.ai_review.status}</span>
      <p>{catalog.ai_review.method}</p>
      <p>
        確認ルールは最大{catalog.ai_review.limit.toLocaleString("ja-JP")}文字です。確認内容は登録したプロンプトによって変わります。
      </p>
      <ul>
        {#each catalog.ai_review.examples as example (example)}
          <li>{example}</li>
        {/each}
      </ul>
      <p>{catalog.ai_review.scope}</p>
    </section>
  {/if}
  <section aria-labelledby="scope-title">
    <h2 id="scope-title">公式資料と確認の範囲</h2>
    <p>{catalog.authorship}</p>
    <p>
      自動チェックだけでJISのAA準拠とは判定しません。外部リンク先の到達確認、PDFの読み順、動画の字幕、地図やチャット等の埋め込み先は別途確認します。
    </p>
    <ul>
      {#each catalog.sources as source (source.id)}
        <li>
          <a href={source.url} target="_blank" rel="noreferrer"
            >{source.title}</a
          >
        </li>
      {/each}
    </ul>
    <details class="planned">
      <summary>提供準備中の自動診断</summary>
      <ul>
        {#each catalog.planned as item (item)}
          <li>{item}</li>
        {/each}
      </ul>
      <p>これらは現在の公開前チェックには含まれません。</p>
    </details>
    <small>チェック内容の版 {catalog.version}</small>
  </section>
</main>

<style>
  .catalog-page {
    width: min(70rem, calc(100% - clamp(2.5rem, 10vw, 12rem)));
    margin-inline: auto;
    padding-block: clamp(2.5rem, 6vw, 5rem);
    color: var(--sc-navy);
  }
  a {
    color: var(--sc-blue);
    text-decoration: underline;
    text-underline-offset: 4px;
  }
  h1 {
    font-size: clamp(1.75rem, 4vw, 2.75rem);
    line-height: 1.5;
    margin: 24px 0 16px;
  }
  h2 {
    font-size: clamp(1.4rem, 2.5vw, 2rem);
    line-height: 1.6;
    margin: 0 0 16px;
  }
  p,
  dd,
  li {
    line-height: 1.9;
  }
  .catalog-heading p,
  section > p {
    max-width: 48rem;
  }
  .filters {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
    gap: 20px;
    margin-top: 32px;
  }
  label {
    display: grid;
    gap: 8px;
    font-size: 15px;
  }
  input,
  select {
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    padding: 12px 14px;
    color: inherit;
    background: #fff;
    border: 1px solid #aebfd4;
    border-radius: 6px;
    font: inherit;
  }
  section {
    margin-top: clamp(2.5rem, 5vw, 4rem);
  }
  output {
    display: block;
    margin-block: 18px;
    font-size: 14px;
    color: #48627d;
  }
  .check-list {
    border-top: 1px solid #d6e1ed;
  }
  .check-row {
    border-bottom: 1px solid #d6e1ed;
  }
  summary {
    cursor: pointer;
    line-height: 1.8;
  }
  .check-row > summary {
    padding: 20px 6px;
  }
  summary > span {
    font-weight: 700;
  }
  .badge {
    display: inline-block;
    padding: 3px 9px;
    margin-inline-start: 12px;
    background: #edf3fa;
    color: #2854a6;
    border-radius: 5px;
    font-size: 12px;
    font-weight: 600;
  }
  section > .badge {
    margin: 0;
  }
  .check-body {
    padding: 0 24px 24px;
    overflow-wrap: anywhere;
  }
  .check-body p {
    max-width: 48rem;
  }
  dl {
    margin: 20px 0;
  }
  dt {
    margin-top: 16px;
    font-weight: 700;
    font-size: 15px;
  }
  dd {
    margin: 6px 0 0;
  }
  .links {
    display: flex;
    flex-wrap: wrap;
    gap: 12px 24px;
    font-size: 14px;
  }
  .profile {
    max-width: 32rem;
    margin-top: 24px;
  }
  li {
    margin-block: 8px;
  }
  .empty {
    padding: 24px;
    background: #edf7ff;
  }
  .planned {
    margin-block: 24px;
  }
  section > small {
    font-size: 13px;
    color: #48627d;
  }
  a:focus-visible,
  summary:focus-visible,
  input:focus-visible,
  select:focus-visible {
    outline: 3px solid var(--sc-blue);
    outline-offset: 4px;
  }
  @media (max-width: 600px) {
    .check-row > summary {
      padding-block: 16px;
    }
    .check-body {
      padding: 0 8px 20px;
    }
    .badge {
      margin-inline-start: 8px;
    }
  }
</style>
