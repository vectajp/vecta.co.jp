<script lang="ts">
  import Sparkles from "@lucide/svelte/icons/sparkles";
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

  <div class="organization-rules">
    <div>
      <h3>
        <Sparkles
          size={23}
          stroke-width={1.6}
          aria-hidden="true"
        />自治体独自のルールで原稿をチェック
      </h3>
      <p>
        庁内の表記基準や、手続きの案内に必ず載せたい項目を自治体ごとに登録します。独自ルールによる指摘は、JISの達成基準と区別して表示します。
      </p>
      <p class="availability">提供予定</p>
    </div>
    <div class="rule-example">
      <dl>
        <dt>表記・禁止語のチェック</dt>
        <dd>
          「子ども」に統一する自治体では、原稿中の「子供」を見つけ、推奨表記を示します。
        </dd>
        <dt>案内の書き漏れをAIで確認</dt>
        <dd>
          「助成金の記事には対象者と申請期限を明記する」と登録すると、該当記事で記載が見当たらない項目を職員に知らせます。
        </dd>
      </dl>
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
  p,
  figure {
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
  .check-screen a:focus-visible {
    outline: 3px solid #2677bd;
    outline-offset: 4px;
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
  .organization-rules .availability {
    font-size: 13px;
    font-weight: 700;
  }
  .rule-example dl {
    margin: 0;
  }
  .rule-example dt {
    font-size: 16px;
    font-weight: 700;
  }
  .rule-example dd {
    margin: 4px 0 0;
    font-size: 14px;
    line-height: 1.8;
  }
  .rule-example dd + dt {
    margin-top: 16px;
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
