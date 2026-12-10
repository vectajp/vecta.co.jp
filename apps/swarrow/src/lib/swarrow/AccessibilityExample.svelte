<script lang="ts">
  import ArrowRight from "@lucide/svelte/icons/arrow-right";
  import FileText from "@lucide/svelte/icons/file-text";
  import Sparkles from "@lucide/svelte/icons/sparkles";
</script>

<figure class="accessibility-example">
  <div class="example-flow">
    <div class="example-step original">
      <h3><span>01</span>原稿をチェック</h3>
      <div class="article-example">
        <FileText size={25} stroke-width={1.5} aria-hidden="true" />
        <p class="article-title">子育て支援のお知らせ</p>
        <p>子育て支援制度の申請を受け付けています。</p>
        <p>詳しくは<mark>こちら</mark>をご確認ください。</p>
      </div>
      <ArrowRight class="example-arrow" size={25} aria-hidden="true" />
    </div>
    <div class="example-step suggestion">
      <h3><span>02</span>AIの改善案を確認</h3>
      <div class="suggestion-example">
        <p class="suggestion-label">
          <Sparkles size={19} stroke-width={1.6} aria-hidden="true" />改善提案
        </p>
        <p class="suggestion-title">リンク先が伝わる文言に</p>
        <p>
          リンク先の内容が分かる表現にすると、読み上げでも案内を把握しやすくなります。
        </p>
        <div class="proposed-copy">
          <span>修正案</span>
          <p>子育て支援制度の申請方法を見る</p>
        </div>
      </div>
      <ArrowRight class="example-arrow" size={25} aria-hidden="true" />
    </div>
    <div class="example-step revised">
      <h3><span>03</span>確認して原稿に反映</h3>
      <div class="article-example">
        <FileText size={25} stroke-width={1.5} aria-hidden="true" />
        <p class="article-title">子育て支援のお知らせ</p>
        <p>子育て支援制度の申請を受け付けています。</p>
        <p class="revised-copy">子育て支援制度の申請方法を見る</p>
      </div>
    </div>
  </div>
  <figcaption>
    リンク文言を改善する例。AIの提案を確認して修正し、承認を経て公開します。
  </figcaption>
</figure>

<style>
  .accessibility-example {
    margin: 36px 0 0;
  }
  .example-flow {
    display: grid;
    grid-template-columns: 1fr 1.12fr 1fr;
    gap: 36px;
  }
  .example-step {
    position: relative;
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  h3 {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 0 0 16px;
    font-size: 18px;
    line-height: 1.6;
  }
  h3 span {
    color: #3679b1;
    font-size: 14px;
    font-weight: 750;
  }
  .article-example,
  .suggestion-example {
    box-sizing: border-box;
    flex: 1;
    padding: 26px 24px;
    border: 1px solid #cfdeea;
    border-radius: 16px;
    background: #fff;
    box-shadow: 0 5px 18px rgba(9, 32, 69, 0.04);
  }
  .article-example > :global(svg) {
    color: #4f799b;
  }
  p {
    margin: 0;
    font-size: 15px;
    line-height: 1.95;
  }
  p + p {
    margin-top: 15px;
  }
  .article-title,
  .suggestion-title {
    font-size: 17px;
    font-weight: 750;
  }
  .article-title {
    margin-top: 12px;
  }
  mark {
    padding: 3px 5px;
    border-bottom: 2px solid #c69038;
    border-radius: 3px;
    background: #fff2cc;
    color: #674a1e;
  }
  .suggestion-example {
    border-color: #8ab4d4;
  }
  .suggestion-label {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 3px 10px;
    border-radius: 20px;
    background: #eaf3fd;
    color: #215d94;
    font-size: 12px;
    font-weight: 700;
  }
  .proposed-copy {
    margin-top: 20px;
    padding: 13px 15px;
    border-radius: 8px;
    background: #edf5fb;
  }
  .proposed-copy span {
    color: #416583;
    font-size: 12px;
    font-weight: 650;
  }
  .proposed-copy p {
    margin-top: 5px;
    font-size: 15px;
    font-weight: 700;
  }
  .revised .article-example {
    border-color: #b2d1c4;
  }
  .revised-copy {
    padding: 10px 12px;
    border-radius: 6px;
    background: #eaf5ef;
    color: #245c45;
    font-weight: 700;
    text-decoration: underline;
    text-underline-offset: 4px;
  }
  :global(.example-arrow) {
    position: absolute;
    top: 52%;
    right: -31px;
    color: #6189ac;
  }
  figcaption {
    margin-top: 18px;
    color: #48627d;
    text-align: center;
    font-size: 14px;
    line-height: 1.8;
  }
  @media (max-width: 1000px) {
    .example-flow {
      gap: 26px;
    }
    .article-example,
    .suggestion-example {
      padding: 22px 18px;
    }
    h3 {
      font-size: 16px;
      gap: 7px;
    }
    :global(.example-arrow) {
      right: -26px;
    }
  }
  @media (max-width: 860px) {
    .accessibility-example {
      margin-top: 28px;
    }
    .example-flow {
      grid-template-columns: 1fr;
      gap: 35px;
    }
    h3 {
      font-size: 18px;
      margin-bottom: 12px;
    }
    .article-example,
    .suggestion-example {
      padding: 24px;
    }
    :global(.example-arrow) {
      top: auto;
      right: calc(50% - 12px);
      bottom: -30px;
      transform: rotate(90deg);
    }
    figcaption {
      text-align: left;
      font-size: 13px;
    }
  }
</style>
