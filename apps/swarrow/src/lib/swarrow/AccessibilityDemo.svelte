<script lang="ts">
  import ArrowRight from "@lucide/svelte/icons/arrow-right";
  import Check from "@lucide/svelte/icons/check";
  import FileCheck from "@lucide/svelte/icons/file-check";
  import FilePen from "@lucide/svelte/icons/file-pen-line";
  import FileText from "@lucide/svelte/icons/file-text";
  import Heading from "@lucide/svelte/icons/heading";
  import ImageIcon from "@lucide/svelte/icons/image";
  import Link from "@lucide/svelte/icons/link";
  import Mail from "@lucide/svelte/icons/mail";
  import ScanLine from "@lucide/svelte/icons/scan-line";
  import Sparkles from "@lucide/svelte/icons/sparkles";
  import Table from "@lucide/svelte/icons/table";
  import Volume from "@lucide/svelte/icons/volume-2";

  const examples = [
    {
      id: "links",
      label: "リンク",
      icon: Link,
      method: "AI校閲",
      status: "改善提案",
      title: "行き先がわかるリンク名に",
      target: "リンクの文言",
      quote: "詳しくはこちらをご確認ください。",
      reason:
        "リンクだけをたどったときも、移動先の内容がわかる文言にします。前後の文脈も確認して提案を判断します。",
      before: "こちら",
      after: "子育て支援制度の申請方法を見る",
      effect: "リンク名から移動先を把握しやすくなります。",
      readingTitle: "リンクだけをたどったとき",
      beforeReading: "こちら",
      afterReading: "子育て支援制度の申請方法を見る",
      source: "https://www.w3.org/WAI/tips/writing/#make-link-text-meaningful",
    },
    {
      id: "images",
      label: "画像の説明",
      icon: ImageIcon,
      method: "自動チェック",
      status: "要確認",
      title: "図の内容を文章でも伝える",
      target: "画像の説明欄",
      quote: "手続きの流れを示す画像に、説明が設定されていません。",
      reason:
        "情報を伝える画像には、内容に合う説明を用意します。本文に同じ説明があるか、装飾の画像かどうかも職員が確認します。",
      before: "画像の説明：設定なし",
      after: "申請書を提出し、内容の確認後に結果通知を受け取る流れ",
      effect: "図を見ることが難しい場合にも、手順を文章で確認できます。",
      readingTitle: "画像に含まれる手順を確認すると",
      beforeReading: "図の手順を伝える説明がない状態",
      afterReading: "申請書を提出 → 内容を確認 → 結果を通知",
      source: "https://www.w3.org/WAI/tutorials/images/informative/",
    },
    {
      id: "headings",
      label: "見出し",
      icon: Heading,
      method: "自動チェック",
      status: "改善提案",
      title: "内容に合った階層にそろえる",
      target: "見出しのレベル",
      quote: "見出し2の下にある項目が、見出し4になっています。",
      reason:
        "見出しの階層を内容の関係に合わせます。見出しだけをたどっても、親子関係を把握しやすくします。",
      before: "見出し4：必要な書類",
      after: "見出し3：必要な書類",
      effect: "申請案内の中の項目として、見出しの関係を整理できます。",
      readingTitle: "見出しだけをたどったとき",
      beforeReading: "見出し2 申請について → 見出し4 必要な書類",
      afterReading: "見出し2 申請について → 見出し3 必要な書類",
      source: "https://www.w3.org/WAI/tutorials/page-structure/headings/",
    },
    {
      id: "tables",
      label: "表の見出し",
      icon: Table,
      method: "自動チェック",
      status: "要確認",
      title: "見出しとセルの情報を対応づける",
      target: "表の見出し行",
      quote: "3つの列に見出しがなく、何の情報かがわかりにくい状態です。",
      reason:
        "内容に合った見出しを、列の見出しセルとして設定します。文字を太くするだけでなく、表の項目と値の関係を伝えます。",
      before: "列の見出し：未設定",
      after: "申請方法 ／ 事前に確認すること ／ 案内先",
      effect: "セルの情報が、どの項目に対応するかを把握しやすくなります。",
      readingTitle: "表の項目と内容を対応づけると",
      beforeReading: "窓口 ／ 持ち物と受付時間 ／ 窓口案内",
      afterReading:
        "申請方法：窓口 ／ 事前に確認すること：持ち物と受付時間 ／ 案内先：窓口案内",
      source: "https://www.w3.org/WAI/tutorials/tables/one-header/",
    },
  ];
  const tableRows = [
    ["窓口", "持ち物と受付時間", "窓口案内"],
    ["郵送", "送付先と同封書類", "郵送の案内"],
    ["オンライン", "入力項目と送信方法", "電子申請の案内"],
  ];
  let active = $state("links");
  let corrected = $state(false);
  let focused = $state(false);
  let target = $state<HTMLElement | null>(null);
  const example = $derived(
    examples.find((item) => item.id === active) ?? examples[0],
  );

  function locate() {
    focused = true;
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }
</script>

<section
  class="interactive-examples"
  aria-labelledby="accessibility-examples-title"
>
  <div class="examples-heading">
    <div>
      <span class="demo-label">操作デモ</span>
      <h3 id="accessibility-examples-title">チェックと改善の具体例</h3>
    </div>
    <p>例を選び、指摘の確認と修正を試せます</p>
  </div>
  <fieldset class="example-selector" aria-label="チェックの具体例を選ぶ">
    {#each examples as item (item.id)}
      <button
        type="button"
        aria-pressed={active === item.id}
        onclick={() => { active = item.id; corrected = false; focused = false; }}
      >
        <item.icon size={21} stroke-width={1.7} aria-hidden="true" />
        {item.label}
      </button>
    {/each}
  </fieldset>

  <div class="example-workspace">
    <div class="example-document">
      <div class="document-heading">
        <span><FileText size={19} aria-hidden="true" />原稿の公開イメージ</span>
        <span class:corrected class="document-state"
          >{corrected ? "修正例を反映" : "指摘箇所を表示"}</span
        >
      </div>
      <div class="document-body">
        <p class="article-category">くらし・手続き</p>
        <p class="article-title">
          {active === "tables" ? "申請方法と確認すること" : "子育て支援の申請について"}
        </p>
        <p class="article-intro">
          手続きの流れと、申請前に確認する情報をご案内します。
        </p>

        {#if active === "links"}
          <div class="context-heading">申請のご案内</div>
          <p>対象となる方や必要な書類は、制度の案内ページで確認できます。</p>
        {:else if active === "headings"}
          <p class="parent-heading"><span>見出し2</span>申請について</p>
        {/if}

        <section
          id="accessibility-demo-target"
          class="issue-target"
          class:is-focused={focused}
          class:is-corrected={corrected}
          aria-label={example.target}
          tabindex="-1"
          bind:this={target}
        >
          <span class="issue-marker"
            >{#if corrected}
              <Check size={15} aria-hidden="true" />反映済み
            {:else}
              <span>01</span>{example.target}
            {/if}</span
          >
          {#if active === "links"}
            {#if corrected}
              <p class="revised-copy link-copy">
                {example.after}<ArrowRight size={16} aria-hidden="true" />
              </p>
            {:else}
              <p>詳しくは<mark>こちら</mark>をご確認ください。</p>
            {/if}
          {:else if active === "images"}
            <figure
              class="procedure-visual"
              aria-label="申請・確認・通知の3段階を表す説明用の図"
            >
              <p>手続きの流れ</p>
              <div class="procedure-steps">
                <div>
                  <FilePen size={27} stroke-width={1.5} aria-hidden="true" />
                  <span>01</span><strong>申請書を提出</strong>
                </div>
                <ArrowRight size={17} aria-hidden="true" />
                <div>
                  <FileCheck size={27} stroke-width={1.5} aria-hidden="true" />
                  <span>02</span><strong>内容を確認</strong>
                </div>
                <ArrowRight size={17} aria-hidden="true" />
                <div>
                  <Mail size={27} stroke-width={1.5} aria-hidden="true" />
                  <span>03</span><strong>結果を通知</strong>
                </div>
              </div>
            </figure>
            <p class="field-label">画像の説明</p>
            <p class:revised-copy={corrected}>
              {#if corrected}
                {example.after}
              {:else}
                <mark>設定なし</mark>
              {/if}
            </p>
          {:else if active === "headings"}
            <p class="child-heading">
              <span>{corrected ? "見出し3" : "見出し4"}</span>
              {#if corrected}
                必要な書類
              {:else}
                <mark>必要な書類</mark>
              {/if}
            </p>
            <p class="supporting-copy">
              申請する手続きに応じた書類を確認し、提出前にそろえてください。
            </p>
          {:else}
            <figure
              class="table-example"
              aria-label="申請方法の表に列の見出しを設定する例"
            >
              <div class="table-header" class:table-corrected={corrected}>
                {#each ["申請方法", "事前に確認すること", "案内先"] as label (label)}
                  <span>{corrected ? label : "見出しなし"}</span>
                {/each}
              </div>
              {#each tableRows as row (row[0])}
                <div class="table-row">
                  {#each row as cell (cell)}
                    <span>{cell}</span>
                  {/each}
                </div>
              {/each}
            </figure>
          {/if}
        </section>

        {#if active === "headings"}
          <p class="next-heading"><span>見出し3</span>申請の方法</p>
          <p class="supporting-copy">
            窓口・郵送・オンラインのうち、利用できる申請方法を確認します。
          </p>
        {:else if active === "links"}
          <p class="document-note">
            詳細を確認してから、申請にお進みください。
          </p>
        {/if}
      </div>
      <div class="document-feedback" aria-live="polite">
        {#if corrected}
          <Check size={18} aria-hidden="true" /><span>{example.effect}</span>
        {:else}
          <ScanLine size={18} aria-hidden="true" />
          <span
            >{focused ? "指摘箇所を確認中です。修正例を反映できます。" : "「指摘箇所を確認」で、修正する場所に移動します。"}</span
          >
        {/if}
      </div>
    </div>

    <div class="example-finding">
      <div class="finding-heading">
        {#if active === "links"}
          <Sparkles size={21} stroke-width={1.7} aria-hidden="true" />
        {:else}
          <ScanLine size={21} stroke-width={1.7} aria-hidden="true" />
        {/if}
        <span>{example.method}</span
        ><span class:corrected class="finding-status"
          >{corrected ? "反映済み" : example.status}</span
        >
      </div>
      <h4>{example.title}</h4>
      <p class="finding-reason">{example.reason}</p>
      <div class="finding-quote">
        <span>指摘 01</span>
        <p>{example.quote}</p>
      </div>

      <button
        class="locate-button"
        type="button"
        aria-controls="accessibility-demo-target"
        onclick={locate}
      >
        <ScanLine size={17} aria-hidden="true" />
        {corrected ? "反映箇所を確認" : "指摘箇所を確認"}
        <ArrowRight size={17} aria-hidden="true" />
      </button>

      <div class="proposed-copy">
        <p class="proposal-title">修正内容</p>
        <div class="diff-before">
          <span>修正前</span>
          <p>{example.before}</p>
        </div>
        <div class="diff-after">
          <span>修正後</span>
          <p>{example.after}</p>
        </div>
      </div>
      <button
        class="apply-button"
        type="button"
        aria-pressed={corrected}
        onclick={() => { corrected = !corrected; focused = false; }}
      >
        {#if corrected}
          <Check size={18} aria-hidden="true" />元の例に戻す
        {:else}
          修正例を原稿に反映<ArrowRight size={18} aria-hidden="true" />
        {/if}
      </button>
      <a
        class="source-link"
        href={example.source}
        target="_blank"
        rel="noopener noreferrer"
        >W3Cの確認ポイントを見る</a
      >
    </div>
  </div>

  <div class="reading-comparison">
    <h4>
      <Volume size={20} stroke-width={1.7} aria-hidden="true" />
      {example.readingTitle}
    </h4>
    <div class="reading-pair">
      <div>
        <span>修正前</span>
        <p>{example.beforeReading}</p>
      </div>
      <ArrowRight size={23} aria-hidden="true" />
      <div class:reading-applied={corrected}>
        <span>修正後</span>
        <p>{example.afterReading}</p>
      </div>
    </div>
    <p class="reading-caption">
      伝わり方を説明するイメージです。実際の読み上げは利用環境で異なります。
    </p>
  </div>
  <p class="example-caption">
    説明用の操作デモです。実際のCMSでは、提案を職員が確認して原稿に反映し、保存・再チェック・承認を経て公開します。
  </p>
</section>

<style>
  .interactive-examples {
    padding: 32px;
    border: 1px solid #c9ddeb;
    border-radius: 20px;
    background: #fff;
    box-shadow: 0 10px 32px rgba(9, 32, 69, 0.04);
  }
  h3,
  h4,
  p,
  figure {
    margin: 0;
  }
  .examples-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 16px;
  }
  .examples-heading > div {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
  }
  h3 {
    font-size: 22px;
    font-weight: 750;
    line-height: 1.5;
  }
  .demo-label {
    padding: 5px 10px;
    border-radius: 6px;
    background: #e7f2fc;
    color: #29699f;
    font-size: 12px;
    font-weight: 700;
  }
  .examples-heading > p {
    color: #48627d;
    font-size: 13px;
  }
  .example-selector {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
    min-width: 0;
    border: 0;
    padding: 0;
    margin: 24px 0;
  }
  .example-selector button {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    gap: 9px;
    padding: 13px 15px;
    border: 1px solid #cddce9;
    border-radius: 9px;
    background: #f8fbfe;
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
    grid-template-columns: 1.12fr 1fr;
    gap: 24px;
    align-items: stretch;
  }
  .example-document {
    display: flex;
    flex-direction: column;
    min-width: 0;
    border: 1px solid #cbdce9;
    border-radius: 12px;
    overflow: hidden;
  }
  .document-heading {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    padding: 16px 20px;
    border-bottom: 1px solid #d8e4ee;
    background: #f0f6fc;
  }
  .document-heading > span:first-child {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    font-weight: 700;
  }
  .document-state {
    padding: 3px 8px;
    border-radius: 5px;
    background: #fff0cf;
    color: #755519;
    font-size: 11px;
    font-weight: 700;
  }
  .document-state.corrected {
    background: #dcefe4;
    color: #245e46;
  }
  .document-body {
    flex: 1;
    padding: 25px 24px;
  }
  .document-body p {
    font-size: 14px;
    line-height: 1.95;
  }
  .document-body .article-category {
    margin-bottom: 10px;
    color: #477392;
    font-size: 11px;
    font-weight: 700;
  }
  .document-body .article-title {
    margin-bottom: 14px;
    font-size: 23px;
    font-weight: 750;
    line-height: 1.6;
  }
  .article-intro {
    color: #4d6177;
  }
  .context-heading {
    margin: 24px 0 12px;
    border-left: 3px solid #3c83b7;
    padding-left: 10px;
    font-size: 16px;
    font-weight: 700;
  }
  .issue-target {
    position: relative;
    min-width: 0;
    margin: 26px 0 0;
    border: 2px solid #d9aa42;
    border-radius: 8px;
    padding: 30px 16px 18px;
    background: #fffaf0;
    scroll-margin-block: 150px;
  }
  .issue-target.is-focused {
    outline: 4px solid #f4d997;
    outline-offset: 3px;
  }
  .issue-target.is-corrected {
    border-color: #63a482;
    background: #f3faf6;
  }
  .issue-target:focus-visible {
    outline: 3px solid #2677bd;
    outline-offset: 4px;
  }
  .issue-marker {
    position: absolute;
    top: -12px;
    left: 12px;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 9px;
    border-radius: 5px;
    background: #9b6913;
    color: #fff;
    font-size: 11px;
    font-weight: 700;
    line-height: 1.5;
  }
  .issue-marker > span {
    font-size: 10px;
    opacity: 0.85;
  }
  .is-corrected .issue-marker {
    background: #28664a;
  }
  mark {
    padding: 2px 4px;
    border-bottom: 2px solid #b98329;
    border-radius: 3px;
    background: #ffe2a0;
    color: #5c3e16;
    font-weight: 700;
  }
  .revised-copy {
    color: #245c45;
    font-weight: 700;
  }
  .link-copy {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    text-decoration: underline;
    text-underline-offset: 4px;
  }
  .link-copy :global(svg) {
    flex-shrink: 0;
  }
  .document-body .document-note {
    margin-top: 20px;
    color: #4d6177;
    font-size: 13px;
  }
  .document-feedback {
    display: flex;
    align-items: start;
    gap: 9px;
    min-height: 54px;
    box-sizing: border-box;
    padding: 15px 20px;
    border-top: 1px solid #d8e4ee;
    background: #f0f6fc;
    color: #365d7f;
    font-size: 12px;
    line-height: 1.8;
  }
  .document-feedback :global(svg) {
    flex-shrink: 0;
    margin-top: 2px;
  }
  .procedure-visual {
    padding: 19px 12px;
    border: 1px solid #bed7e8;
    border-radius: 8px;
    background: #e9f3fa;
  }
  .procedure-visual > p {
    margin-bottom: 16px;
    text-align: center;
    font-size: 14px;
    font-weight: 700;
  }
  .procedure-steps {
    display: grid;
    grid-template-columns: 1fr auto 1fr auto 1fr;
    align-items: center;
    gap: 6px;
    color: #3477a9;
  }
  .procedure-steps > div {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 14px 5px;
    border: 1px solid #c6dbea;
    border-radius: 7px;
    background: #fff;
  }
  .procedure-steps span {
    margin-top: 9px;
    color: #6383a0;
    font-size: 10px;
    font-weight: 700;
  }
  .procedure-steps strong {
    margin-top: 4px;
    color: #17476e;
    font-size: 12px;
    white-space: nowrap;
  }
  .document-body .field-label {
    margin-top: 20px;
    color: #48627d;
    font-size: 11px;
    font-weight: 700;
  }
  .field-label + p {
    margin-top: 5px;
  }
  .parent-heading,
  .child-heading,
  .next-heading {
    display: flex;
    align-items: center;
    gap: 10px;
    font-weight: 700;
  }
  .document-body .parent-heading {
    margin-top: 22px;
    font-size: 17px;
  }
  .document-body .child-heading,
  .document-body .next-heading {
    font-size: 15px;
  }
  .parent-heading > span,
  .child-heading > span,
  .next-heading > span {
    flex-shrink: 0;
    border: 1px solid #bbcddd;
    border-radius: 4px;
    padding: 1px 6px;
    background: #fff;
    color: #426480;
    font-size: 10px;
    font-weight: 600;
  }
  .document-body .next-heading {
    margin: 25px 0 0;
  }
  .document-body .supporting-copy {
    margin-top: 12px;
    color: #4d6177;
    font-size: 13px;
  }
  .table-example {
    overflow: hidden;
    border: 1px solid #c7d5df;
    border-radius: 5px;
    background: #fff;
  }
  .table-header,
  .table-row {
    display: grid;
    grid-template-columns: 0.8fr 1.2fr 1fr;
  }
  .table-header {
    background: #fff0ce;
    color: #77551c;
  }
  .table-header.table-corrected {
    background: #dcefe3;
    color: #245c45;
    font-weight: 700;
  }
  .table-header span,
  .table-row span {
    padding: 11px 8px;
    font-size: 12px;
    line-height: 1.8;
    overflow-wrap: anywhere;
  }
  .table-header span + span,
  .table-row span + span {
    border-left: 1px solid #d2dee7;
  }
  .table-row {
    border-top: 1px solid #d2dee7;
  }
  .table-row:nth-child(odd) {
    background: #f5f8fb;
  }
  .example-finding {
    min-width: 0;
    padding: 24px;
    border: 1px solid #b8d0e5;
    border-radius: 12px;
    background: #f4f9fe;
  }
  .finding-heading {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
    color: #286ca5;
    font-size: 12px;
    font-weight: 700;
  }
  .finding-status {
    padding: 3px 8px;
    margin-left: auto;
    border-radius: 4px;
    background: #e0ecf8;
    color: #315d83;
    font-size: 11px;
  }
  .finding-status.corrected {
    background: #dcefe4;
    color: #245e46;
  }
  h4 {
    margin-top: 16px;
    font-size: 21px;
    font-weight: 750;
    line-height: 1.6;
  }
  .finding-reason {
    margin-top: 11px;
    color: #3d5874;
    font-size: 14px;
    line-height: 1.95;
  }
  .finding-quote {
    display: flex;
    gap: 10px;
    align-items: start;
    margin-top: 18px;
    padding: 12px;
    border-left: 3px solid #c99735;
    border-radius: 3px;
    background: #fff;
  }
  .finding-quote > span {
    white-space: nowrap;
    color: #8a611b;
    font-size: 11px;
    font-weight: 700;
    line-height: 1.9;
  }
  .finding-quote p {
    font-size: 13px;
    line-height: 1.8;
  }
  .locate-button {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
    width: 100%;
    margin-top: 12px;
    padding: 11px;
    border: 1px solid #b7d0e5;
    border-radius: 7px;
    background: #fff;
    color: #285f91;
    font: inherit;
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
  }
  .locate-button:hover {
    background: #e7f1fa;
  }
  .proposed-copy {
    overflow: hidden;
    margin-top: 22px;
    border: 1px solid #ccdae5;
    border-radius: 8px;
    background: #fff;
  }
  .proposal-title {
    padding: 11px 14px;
    border-bottom: 1px solid #d9e3eb;
    color: #48627d;
    font-size: 11px;
    font-weight: 700;
  }
  .diff-before,
  .diff-after {
    display: flex;
    align-items: start;
    gap: 10px;
    padding: 11px 14px;
  }
  .diff-before {
    color: #8e4940;
    background: #fcf1ee;
  }
  .diff-after {
    color: #275e45;
    background: #edf7f0;
  }
  .diff-before > span,
  .diff-after > span {
    flex-shrink: 0;
    font-size: 10px;
    line-height: 2.2;
    font-weight: 700;
  }
  .diff-before p,
  .diff-after p {
    font-size: 13px;
    line-height: 1.9;
  }
  .diff-after p {
    font-weight: 700;
  }
  .apply-button {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 9px;
    width: 100%;
    margin-top: 14px;
    padding: 14px 12px;
    border: 1px solid var(--sc-navy);
    border-radius: 8px;
    background: var(--sc-navy);
    color: #fff;
    font: inherit;
    font-size: 13px;
    font-weight: 700;
    cursor: pointer;
  }
  .apply-button:hover {
    background: #21436b;
  }
  .apply-button[aria-pressed="true"] {
    background: #e6f3eb;
    color: #245c45;
    border-color: #85b69a;
  }
  .source-link {
    display: block;
    margin-top: 13px;
    color: #486c8c;
    text-align: center;
    font-size: 12px;
    text-underline-offset: 4px;
  }
  .reading-comparison {
    margin-top: 24px;
    padding: 22px;
    border: 1px solid #cfdfec;
    border-radius: 12px;
    background: #f7fafd;
  }
  .reading-comparison h4 {
    display: flex;
    align-items: center;
    gap: 9px;
    margin: 0;
    font-size: 15px;
  }
  .reading-pair {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    gap: 16px;
    align-items: center;
    margin-top: 16px;
  }
  .reading-pair > div {
    min-width: 0;
    padding: 14px 17px;
    border: 1px solid #d9e3ec;
    border-radius: 8px;
    background: #fff;
  }
  .reading-pair > div.reading-applied {
    border-color: #83b699;
    background: #eef8f2;
  }
  .reading-pair > div > span {
    color: #536b82;
    font-size: 11px;
    font-weight: 700;
  }
  .reading-pair p {
    margin-top: 6px;
    font-size: 14px;
    line-height: 1.85;
  }
  .reading-pair > :global(svg) {
    color: #497eaa;
  }
  .reading-caption,
  .example-caption {
    margin-top: 14px;
    color: #536b82;
    font-size: 11px;
    line-height: 1.9;
  }
  .example-caption {
    margin-top: 20px;
    font-size: 12px;
  }
  @media (max-width: 1050px) {
    .example-workspace {
      grid-template-columns: 1fr 1fr;
      gap: 18px;
    }
    .document-body {
      padding: 22px 18px;
    }
    .example-finding {
      padding: 20px 18px;
    }
    .procedure-steps {
      gap: 3px;
    }
    .procedure-steps strong {
      font-size: 10px;
    }
    .procedure-steps > :global(svg) {
      width: 13px;
    }
    .issue-target {
      padding-inline: 12px;
    }
    .table-header span,
    .table-row span {
      padding-inline: 6px;
      font-size: 11px;
    }
  }
  @media (max-width: 800px) {
    .interactive-examples {
      padding: 24px 18px;
      border-radius: 14px;
    }
    .examples-heading {
      gap: 10px;
    }
    .examples-heading > div {
      gap: 8px;
    }
    h3 {
      font-size: 20px;
    }
    .example-selector {
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      margin: 20px 0;
    }
    .example-selector button {
      padding: 12px 9px;
      font-size: 14px;
    }
    .example-workspace {
      grid-template-columns: 1fr;
      gap: 16px;
    }
    .document-body {
      padding: 24px 18px;
    }
    .document-body .article-title {
      font-size: 22px;
    }
    .document-heading {
      padding: 14px 15px;
    }
    .document-heading > span:first-child {
      font-size: 12px;
    }
    .document-feedback {
      padding: 14px 16px;
    }
    .procedure-steps strong {
      font-size: 11px;
    }
    .procedure-steps > :global(svg) {
      width: 15px;
    }
    .table-header span,
    .table-row span {
      padding: 11px 7px;
      font-size: 12px;
    }
    .example-finding {
      padding: 22px 19px;
    }
    .finding-reason {
      font-size: 14px;
    }
    .locate-button,
    .apply-button {
      font-size: 13px;
      padding-block: 13px;
    }
    .reading-comparison {
      padding: 19px 16px;
    }
    .reading-pair {
      grid-template-columns: 1fr;
      gap: 10px;
    }
    .reading-pair > :global(svg) {
      justify-self: center;
      transform: rotate(90deg);
      width: 19px;
      height: 19px;
    }
    .reading-pair p {
      font-size: 13px;
    }
  }
  @media (max-width: 600px) {
    .procedure-steps {
      grid-template-columns: 1fr;
      gap: 7px;
    }
    .procedure-steps > div {
      flex-direction: row;
      justify-content: start;
      gap: 10px;
      padding: 11px;
    }
    .procedure-steps span,
    .procedure-steps strong {
      margin: 0;
    }
    .procedure-steps > :global(svg) {
      justify-self: center;
      transform: rotate(90deg);
      height: 13px;
    }
    .procedure-steps strong {
      font-size: 12px;
    }
  }
  @media (max-width: 380px) {
    .interactive-examples {
      padding-inline: 13px;
    }
    .document-body {
      padding-inline: 13px;
    }
    .issue-target {
      padding-inline: 9px;
    }
    .procedure-visual {
      padding-inline: 8px;
    }
    .table-header span,
    .table-row span {
      padding-inline: 4px;
      font-size: 11px;
    }
    .example-finding {
      padding-inline: 15px;
    }
  }
</style>
