<script lang="ts">
  import ArrowRight from "@lucide/svelte/icons/arrow-right";
  import Check from "@lucide/svelte/icons/check";
  import FileText from "@lucide/svelte/icons/file-text";
  import Heading from "@lucide/svelte/icons/heading";
  import ImageIcon from "@lucide/svelte/icons/image";
  import Link from "@lucide/svelte/icons/link";
  import Sparkles from "@lucide/svelte/icons/sparkles";
  import Table from "@lucide/svelte/icons/table";

  const examples = [
    {
      id: "links",
      label: "リンク",
      icon: Link,
      method: "AI校閲・改善提案",
      title: "リンク先が伝わる文言に",
      quote: "詳しくはこちらをご確認ください。",
      reason:
        "リンク先の内容が分かる表現にすると、読み上げでも案内を把握しやすくなります。",
      replacement: "子育て支援制度の申請方法を見る",
    },
    {
      id: "images",
      label: "画像の説明",
      icon: ImageIcon,
      method: "自動チェック・要確認",
      title: "画像に説明を追加",
      quote: "画像の説明が設定されていません。",
      reason:
        "画像で伝えている内容を、読み上げでも伝えられるようにします。画像の役割と本文の説明を確認します。",
      replacement: "申請書を提出し、内容の確認後に結果通知を受け取る流れ",
    },
    {
      id: "headings",
      label: "見出し",
      icon: Heading,
      method: "自動チェック・改善提案",
      title: "見出しの関係を整理",
      quote: "見出し2の次が見出し4になっています。",
      reason:
        "内容の階層に合う見出しにすると、見出しをたどる利用者も情報を探しやすくなります。",
      replacement: "「申請について」の下を見出し3「必要な書類」に",
    },
    {
      id: "tables",
      label: "表の見出し",
      icon: Table,
      method: "自動チェック・要確認",
      title: "列の内容が伝わる見出しに",
      quote: "表の見出しが空です。",
      reason:
        "それぞれの列が何を表しているか分かるように、内容に合った見出しを設定します。",
      replacement: "列の見出しに「申請の方法」「必要なもの」を設定",
    },
  ];
  let active = $state("links");
  let corrected = $state(false);
  const example = $derived(
    examples.find((item) => item.id === active) ?? examples[0],
  );
</script>

<div class="accessibility-experience">
  <div class="workflow-overview">
    <ol class="workflow-copy">
      <li>
        <span class="step-number">01</span>
        <div>
          <h3>書きながら確認</h3>
          <p>
            本文の構造は編集中に確認。保存した原稿で、公開前のチェックを行います。
          </p>
        </div>
      </li>
      <li>
        <span class="step-number">02</span>
        <div>
          <h3>理由と対応方法がわかる</h3>
          <p>
            該当箇所・対応方法・確認の根拠を表示。AI校閲では、文章の修正案も確認できます。
          </p>
        </div>
      </li>
      <li>
        <span class="step-number">03</span>
        <div>
          <h3>原稿を直して承認・公開</h3>
          <p>
            指摘箇所へ移動し、内容を確認して修正。再チェックを経て、承認・公開します。
          </p>
        </div>
      </li>
    </ol>
    <figure class="check-screen">
      <a
        href="/cms/accessibility-check.webp"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="診断・公開前チェックの画面を拡大して見る"
      >
        <img
          src="/cms/accessibility-check.webp"
          alt="要修正・要確認・改善提案を分け、見出しの指摘と対応方法・根拠・該当箇所への移動を表示する実画面"
          width="1470"
          height="835"
          loading="lazy"
        >
      </a>
      <figcaption>診断・公開前チェックの画面例</figcaption>
    </figure>
  </div>

  <div class="finding-levels">
    <p class="fix"><span>要修正</span>対応が必要な項目</p>
    <p class="review"><span>要確認</span>職員の判断が必要な項目</p>
    <p class="suggestion"><span>改善提案</span>より伝わりやすくする提案</p>
  </div>

  <section
    class="interactive-examples"
    aria-labelledby="accessibility-examples-title"
  >
    <div class="examples-heading">
      <h3 id="accessibility-examples-title">チェックと改善の具体例</h3>
      <span>修正前後を切り替えて確認できます</span>
    </div>
    <fieldset class="example-selector" aria-label="チェックの具体例を選ぶ">
      {#each examples as item (item.id)}
        <button
          type="button"
          aria-pressed={active === item.id}
          onclick={() => { active = item.id; corrected = false; }}
        >
          <item.icon size={20} stroke-width={1.7} aria-hidden="true" />
          {item.label}
        </button>
      {/each}
    </fieldset>

    <div class="example-workspace">
      <div class="example-document">
        <div class="document-heading">
          <span><FileText size={19} aria-hidden="true" />原稿の内容</span>
          <span class:corrected class="document-state"
            >{corrected ? "修正後の例" : "修正前の例"}</span
          >
        </div>
        <div class="document-body" aria-live="polite">
          <p class="article-title">
            {active === "tables" ? "申請のご案内" : "子育て支援のお知らせ"}
          </p>
          {#if active === "links"}
            <p>子育て支援制度の申請を受け付けています。</p>
            {#if corrected}
              <p class="revised-copy">{example.replacement}</p>
            {:else}
              <p>詳しくは<mark>こちら</mark>をご確認ください。</p>
            {/if}
          {:else if active === "images"}
            <figure
              class="procedure-visual"
              aria-label="申請から確認、通知への流れを示す図の例"
            >
              <p>手続きの流れ</p>
              <div>
                <span>申請</span><ArrowRight size={18} aria-hidden="true" />
                <span>確認</span><ArrowRight size={18} aria-hidden="true" />
                <span>通知</span>
              </div>
            </figure>
            <p class="field-label">画像の説明</p>
            <p class:revised-copy={corrected}>
              {#if corrected}
                {example.replacement}
              {:else}
                <mark>設定なし</mark>
              {/if}
            </p>
          {:else if active === "headings"}
            <div class="heading-tree">
              <p><span>見出し2</span>申請について</p>
              <p class:revised-copy={corrected}>
                <span>{corrected ? "見出し3" : "見出し4"}</span>
                {#if corrected}
                  必要な書類
                {:else}
                  <mark>必要な書類</mark>
                {/if}
              </p>
            </div>
            <p>本人確認書類など、申請時に必要なものを案内します。</p>
          {:else}
            <figure
              class="table-example"
              aria-label="表の列見出しを設定する前後の例"
            >
              <div class:table-corrected={corrected} class="table-header">
                <span>{corrected ? "申請の方法" : "（見出しなし）"}</span>
                <span>{corrected ? "必要なもの" : "（見出しなし）"}</span>
              </div>
              <div><span>窓口での申請</span><span>本人確認書類</span></div>
            </figure>
          {/if}
        </div>
        <button
          class="preview-toggle"
          type="button"
          aria-pressed={corrected}
          onclick={() => { corrected = !corrected; }}
        >
          {#if corrected}
            <Check size={18} aria-hidden="true" />修正前の例に戻す
          {:else}
            修正後の例を見る<ArrowRight size={18} aria-hidden="true" />
          {/if}
        </button>
      </div>

      <div class="example-finding">
        <div class="finding-heading">
          <Sparkles size={22} stroke-width={1.7} aria-hidden="true" />
          <span>{example.method}</span>
        </div>
        <h4>{example.title}</h4>
        <dl>
          <div>
            <dt>該当箇所</dt>
            <dd class="finding-quote">{example.quote}</dd>
          </div>
          <div>
            <dt>理由</dt>
            <dd>{example.reason}</dd>
          </div>
          <div class="proposed-copy">
            <dt>対応・修正の例</dt>
            <dd>{example.replacement}</dd>
          </div>
        </dl>
      </div>
    </div>
    <p class="example-caption">
      説明用の修正例です。AIの提案は職員が内容を確認して反映します。
    </p>
  </section>

  <div class="organization-rules">
    <div>
      <h3>
        <Sparkles
          size={23}
          stroke-width={1.6}
          aria-hidden="true"
        />自治体独自の文章ルールも登録
      </h3>
      <p>
        表記の統一や、手続き案内で確認したい観点を登録。記事ごとにAIが校閲し、該当箇所・理由・修正案を示します。
      </p>
    </div>
    <div class="rule-example">
      <p>登録する確認ルールの例</p>
      <ul>
        <li>対象者・申請期限・必要書類が書かれているか</li>
        <li>金額や日付、対象条件に食い違いがないか</li>
        <li>住民に伝わりやすい表現になっているか</li>
      </ul>
    </div>
  </div>
</div>

<style>
  .accessibility-experience {
    margin-top: 40px;
  }
  .workflow-overview {
    display: grid;
    grid-template-columns: 0.85fr 1.9fr;
    gap: 40px;
    align-items: center;
  }
  .workflow-copy {
    display: grid;
    gap: 28px;
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .workflow-copy li {
    display: flex;
    gap: 14px;
  }
  .step-number {
    color: #327ab4;
    font-size: 16px;
    font-weight: 800;
    line-height: 1.7;
  }
  h3,
  h4,
  p,
  figure,
  dl,
  dd {
    margin: 0;
  }
  h3 {
    font-size: 21px;
    font-weight: 750;
    line-height: 1.5;
  }
  .workflow-copy p,
  .organization-rules p {
    margin-top: 10px;
    font-size: 15px;
    line-height: 1.9;
    color: #3d5874;
  }
  .check-screen {
    min-width: 0;
  }
  .check-screen a {
    display: block;
    border: 1px solid #d3e1ec;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 12px 34px rgba(9, 32, 69, 0.12);
  }
  .check-screen img {
    display: block;
    width: 100%;
    height: auto;
  }
  figcaption {
    margin-top: 13px;
    font-size: 13px;
    color: #48627d;
    text-align: center;
  }
  .finding-levels {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 16px 32px;
    margin: 32px 0 48px;
  }
  .finding-levels p {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 14px;
    color: #3d5874;
  }
  .finding-levels span {
    border-radius: 7px;
    padding: 5px 11px;
    font-weight: 750;
  }
  .fix span {
    background: #fae8e5;
    color: #983f32;
  }
  .review span {
    background: #fcf0d3;
    color: #775519;
  }
  .suggestion span {
    background: #e2eefb;
    color: #265d91;
  }
  .interactive-examples {
    padding: 32px;
    border: 1px solid #cedfec;
    border-radius: 20px;
    background: #fff;
    box-shadow: 0 8px 28px rgba(9, 32, 69, 0.04);
  }
  .examples-heading {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    align-items: baseline;
  }
  .examples-heading > span {
    color: #48627d;
    font-size: 13px;
  }
  .example-selector {
    border: 0;
    padding: 0;
    min-width: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin: 24px 0;
  }
  .example-selector button {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 11px 20px;
    border: 1px solid #cddce9;
    border-radius: 9px;
    background: #fff;
    color: #3d5874;
    font: inherit;
    font-size: 15px;
    font-weight: 700;
    cursor: pointer;
  }
  .example-selector button[aria-pressed="true"] {
    color: #fff;
    border-color: var(--sc-navy);
    background: var(--sc-navy);
  }
  .example-selector button:hover {
    border-color: #3679b1;
  }
  button:focus-visible,
  a:focus-visible {
    outline: 3px solid #2677bd;
    outline-offset: 4px;
  }
  .example-workspace {
    display: grid;
    grid-template-columns: 1.1fr 1fr;
    gap: 26px;
  }
  .example-document {
    display: flex;
    flex-direction: column;
    min-width: 0;
    border: 1px solid #d1dfeb;
    border-radius: 12px;
    overflow: hidden;
  }
  .document-heading {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    padding: 15px 20px;
    border-bottom: 1px solid #d8e4ee;
    background: #f4f8fc;
  }
  .document-heading > span:first-child {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    font-weight: 700;
  }
  .document-state {
    padding: 3px 9px;
    border-radius: 5px;
    background: #fff0cf;
    color: #755519;
    font-size: 12px;
    font-weight: 700;
  }
  .document-state.corrected {
    background: #e1f2e9;
    color: #245e46;
  }
  .document-body {
    flex: 1;
    min-height: 218px;
    padding: 26px;
  }
  .document-body p {
    font-size: 15px;
    line-height: 1.95;
  }
  .document-body p + p {
    margin-top: 17px;
  }
  .document-body .article-title {
    margin-bottom: 23px;
    font-size: 19px;
    font-weight: 750;
  }
  mark {
    padding: 3px 5px;
    border-bottom: 2px solid #c69038;
    border-radius: 3px;
    background: #fff2cc;
    color: #674a1e;
  }
  .revised-copy {
    padding: 10px 12px;
    border-radius: 6px;
    background: #eaf5ef;
    color: #245c45;
    font-weight: 700;
  }
  .preview-toggle {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    gap: 10px;
    padding: 15px;
    border: 0;
    border-top: 1px solid #d1dfeb;
    color: #205d95;
    background: #f4f8fc;
    font: inherit;
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
  }
  .preview-toggle:hover {
    background: #e5eff9;
  }
  .example-finding {
    padding: 24px;
    min-width: 0;
    border: 1px solid #a7c6e2;
    border-radius: 12px;
    background: #f4f9fe;
  }
  .finding-heading {
    display: flex;
    align-items: center;
    gap: 9px;
    color: #286ca5;
    font-size: 13px;
    font-weight: 700;
  }
  h4 {
    margin-top: 15px;
    font-size: 21px;
    font-weight: 750;
  }
  dl {
    display: grid;
    gap: 17px;
    margin-top: 22px;
  }
  dt {
    color: #48627d;
    font-size: 12px;
    font-weight: 700;
  }
  dd {
    margin-top: 5px;
    font-size: 14px;
    line-height: 1.85;
  }
  .finding-quote {
    border-left: 3px solid #dfb55d;
    padding-left: 12px;
  }
  .proposed-copy {
    padding: 14px 16px;
    border: 1px solid #d1e2f0;
    border-radius: 8px;
    background: #fff;
  }
  .proposed-copy dd {
    font-weight: 700;
  }
  .example-caption {
    margin-top: 18px;
    color: #48627d;
    font-size: 13px;
    line-height: 1.8;
  }
  .procedure-visual {
    padding: 22px 16px;
    border: 1px solid #cee2ee;
    border-radius: 9px;
    background: #eaf6fc;
  }
  .procedure-visual p {
    margin-bottom: 15px;
    text-align: center;
    font-weight: 700;
  }
  .procedure-visual > div {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    color: #3c7ba9;
  }
  .procedure-visual span {
    padding: 9px 14px;
    border: 1px solid #b9d4e7;
    border-radius: 6px;
    background: #fff;
    color: #17476e;
    font-size: 14px;
    font-weight: 700;
  }
  .document-body .field-label {
    margin-top: 20px;
    font-size: 12px;
    font-weight: 700;
    color: #48627d;
  }
  .document-body .field-label + p {
    margin-top: 5px;
  }
  .heading-tree {
    display: grid;
    gap: 16px;
    margin-bottom: 20px;
  }
  .heading-tree p {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
  }
  .heading-tree p + p {
    margin: 0 0 0 20px;
  }
  .heading-tree span {
    border: 1px solid #c9d8e6;
    padding: 2px 8px;
    border-radius: 4px;
    color: #426480;
    font-size: 12px;
  }
  .table-example {
    border: 1px solid #d0dce6;
    border-radius: 6px;
    overflow: hidden;
  }
  .table-example > div {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
  .table-example span {
    padding: 12px;
    font-size: 13px;
    line-height: 1.8;
  }
  .table-example span + span {
    border-left: 1px solid #d0dce6;
  }
  .table-header {
    background: #fff4db;
    border-bottom: 1px solid #d0dce6;
    color: #76531b;
  }
  .table-header.table-corrected {
    background: #e5f3ec;
    color: #245c45;
    font-weight: 700;
  }
  .organization-rules {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 40px;
    align-items: center;
    margin-top: 40px;
    padding: 32px;
    border-radius: 16px;
    background: #e2eef9;
  }
  .organization-rules h3 {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .organization-rules h3 :global(svg) {
    flex-shrink: 0;
    color: #286ca5;
  }
  .organization-rules .rule-example {
    padding: 20px 24px;
    border: 1px solid #c1d6e8;
    border-radius: 10px;
    background: #fff;
  }
  .rule-example p {
    margin: 0;
    color: #48627d;
    font-size: 12px;
    font-weight: 700;
  }
  ul {
    padding-left: 20px;
    margin: 12px 0 0;
    font-size: 14px;
    line-height: 2;
  }
  @media (max-width: 1100px) {
    .workflow-overview {
      grid-template-columns: 1fr;
      gap: 28px;
    }
    .workflow-copy {
      grid-template-columns: repeat(3, 1fr);
      gap: 22px;
    }
    .workflow-copy li {
      gap: 10px;
    }
    .workflow-copy h3 {
      font-size: 18px;
    }
    .examples-heading {
      align-items: start;
      flex-direction: column;
      gap: 8px;
    }
  }
  @media (max-width: 700px) {
    .accessibility-experience {
      margin-top: 28px;
    }
    .workflow-copy {
      grid-template-columns: 1fr;
      gap: 22px;
    }
    .workflow-copy h3 {
      font-size: 20px;
    }
    .workflow-copy p {
      margin-top: 6px;
    }
    .finding-levels {
      justify-content: start;
      flex-direction: column;
      gap: 12px;
      margin: 26px 0 32px;
    }
    .interactive-examples {
      padding: 22px 16px;
      border-radius: 14px;
    }
    .examples-heading h3 {
      font-size: 20px;
    }
    .example-selector {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      margin: 20px 0;
    }
    .example-selector button {
      justify-content: center;
      padding: 11px 7px;
      font-size: 14px;
      gap: 6px;
    }
    .example-workspace {
      grid-template-columns: 1fr;
      gap: 16px;
    }
    .document-heading {
      padding: 13px 15px;
    }
    .document-body {
      padding: 22px 17px;
      min-height: 210px;
    }
    .example-finding {
      padding: 21px 17px;
    }
    h4 {
      font-size: 20px;
    }
    .procedure-visual {
      padding: 18px 10px;
    }
    .procedure-visual > div {
      gap: 5px;
    }
    .procedure-visual span {
      padding: 8px;
      font-size: 13px;
    }
    .procedure-visual div :global(svg) {
      width: 14px;
      flex-shrink: 0;
    }
    .organization-rules {
      grid-template-columns: 1fr;
      gap: 20px;
      padding: 24px 18px;
      margin-top: 28px;
    }
    .organization-rules h3 {
      font-size: 20px;
    }
    .organization-rules .rule-example {
      padding: 18px;
    }
  }
</style>
