<script lang="ts">
  import ArrowRight from "@lucide/svelte/icons/arrow-right";

  const diagram = "/security/layered-defense-access-20261208.webp";
</script>

<section aria-labelledby="security-summary-title">
  <div class="content">
    <div class="summary">
      <h2 id="security-summary-title">強固なセキュリティ</h2>
      <p>
        職員の所属や役割に応じて、閲覧できるデータや操作の範囲を制限します。運営元の株式会社Vectaは、情報セキュリティの国際規格「ISO/IEC
        27001」の認証を取得しています。
      </p>
      <a class="details" href="/security/">
        セキュリティ対策の詳細を見る
        <ArrowRight size={19} aria-hidden="true" />
      </a>
    </div>
    <a
      class="diagram"
      href={diagram}
      data-image-preview
      aria-label="アクセス権限を確認する仕組みの図を拡大"
    >
      <img
        src={diagram}
        width="1536"
        height="1024"
        alt="ログイン時の本人確認に加え、操作権限と対象データの公開範囲をサーバー側で確認します。"
        loading="lazy"
        decoding="async"
      >
    </a>
  </div>
</section>

<style>
  section {
    background: #f0f7fd;
    color: var(--sc-navy);
    padding-block: clamp(32px, 4.5vw, 64px);
  }
  .content {
    width: min(88%, 1080px);
    margin-inline: auto;
    display: grid;
    grid-template-columns: 1.25fr 1fr;
    align-items: center;
    gap: clamp(32px, 6vw, 84px);
  }
  h2 {
    font-size: clamp(1.5rem, 2.55vw, 2.125rem);
    font-weight: 800;
    line-height: 1.45;
    letter-spacing: -0.02em;
    margin: 0;
  }
  p {
    margin: 1rem 0 0;
    color: #344e68;
    font-size: 1rem;
    line-height: 1.9;
    text-wrap: pretty;
  }
  a:focus-visible {
    outline: 3px solid #1266a4;
    outline-offset: 4px;
  }
  .details {
    display: inline-flex;
    gap: 8px;
    align-items: center;
    min-height: 44px;
    margin-top: 12px;
    color: #125b9b;
    font-size: 1rem;
    font-weight: 700;
    text-decoration: underline;
    text-underline-offset: 0.3em;
  }
  .details:hover {
    color: #07376a;
    text-decoration-thickness: 2px;
  }
  .diagram {
    display: block;
    background: #fff;
    padding: clamp(12px, 1.5vw, 20px);
    border-radius: 16px;
    cursor: zoom-in;
  }
  img {
    display: block;
    width: 100%;
    height: auto;
  }
  @media (max-width: 760px) {
    .content {
      max-width: 520px;
      grid-template-columns: 1fr;
      gap: 16px;
    }
  }
</style>
