<section class="layered-security" aria-labelledby="layered-security-title">
  <div class="container">
    <h2 id="layered-security-title">複数の対策を重ねる多層防御</h2>
    <p class="lead">
      機能に応じて、認証、APIの権限確認、データの公開範囲、秘密情報の管理を組み合わせます。監視・通知とバックアップで運用を支えます。
    </p>
    <figure>
      <a
        href="/security/layered-defense-20261208.webp"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="多層防御の概念図を拡大して見る"
      >
        <img
          src="/security/layered-defense-20261208.webp"
          alt="認証・接続制御、APIの組織・サイト・役割の権限確認、公開情報と申込情報の分離とCSP、Secret Manager・IAMを重ねてSwarrowを保護し、Cloud Monitoringによる監視・通知とDBのバックアップ・時点復旧が運用を支える概念図。"
          width="1536"
          height="1024"
          loading="lazy"
          decoding="async"
        >
      </a>
      <figcaption>
        認証・IP制限などの適用範囲は、機能・設定によって異なります。図を選ぶと拡大できます。
      </figcaption>
    </figure>
  </div>
</section>

<style>
  .layered-security {
    padding-block: clamp(40px, 5vw, 64px);
    background: #f2f7fa;
    color: var(--sc-navy);
  }
  .container {
    width: min(1160px, calc(100% - 48px));
    margin-inline: auto;
  }
  h2 {
    margin: 0;
    font-size: clamp(25px, 2.6vw, 34px);
    line-height: 1.5;
  }
  .lead {
    max-width: 75ch;
    margin: 16px 0 0;
    font-size: 16px;
    line-height: 1.85;
    color: var(--sc-text-secondary);
  }
  figure {
    margin: 28px 0 0;
    padding: 20px;
    border: 1px solid var(--sc-border);
    border-radius: 12px;
    background: #fff;
    break-inside: avoid;
  }
  a,
  img {
    display: block;
  }
  a:focus-visible {
    outline: 3px solid var(--sc-blue);
    outline-offset: 4px;
  }
  img {
    width: 100%;
    height: auto;
  }
  figcaption {
    margin-top: 16px;
    font-size: 14px;
    line-height: 1.8;
    color: var(--sc-text-secondary);
  }
  @media (max-width: 600px) {
    figure {
      padding: 12px;
    }
  }
</style>
