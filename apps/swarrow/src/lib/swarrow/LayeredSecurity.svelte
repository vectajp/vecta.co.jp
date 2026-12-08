<section class="layered-security" aria-labelledby="layered-security-title">
  <div class="container">
    <h2 id="layered-security-title">複数の対策を重ねる多層防御</h2>
    <p class="lead">
      管理機能では、ログイン時の認証に加えて、サーバー側で操作権限と対象データを確認します。利用者の所属・役割・公開範囲に応じて、扱える操作と情報を制限します。
    </p>
    <figure>
      <a
        href="/security/layered-defense-access-20261208.webp"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="多層防御の概念図を拡大して見る"
      >
        <img
          src="/security/layered-defense-access-20261208.webp"
          alt="管理画面からの要求に対し、本人確認、操作権限、組織・サイト・公開範囲を段階ごとに確認し、許可された操作・情報に限定する概念図。ログイン済みでも、権限外の操作や他組織のデータ取得は拒否する。"
          width="1536"
          height="1024"
          loading="lazy"
          decoding="async"
        >
      </a>
      <figcaption>
        管理機能の概念図です。適用範囲は機能・設定によって異なります。図を選ぶと拡大できます。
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
