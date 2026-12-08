<section class="layered-security" aria-labelledby="layered-security-title">
  <div class="container">
    <h2 id="layered-security-title">複数の対策を重ねる多層防御</h2>
    <p class="lead">
      なりすまし、不正な入力、AIへの不正な指示などに対し、認証、入力・出力の処理、APIでの権限確認を組み合わせます。CMSやAI提案など、機能ごとの具体的な対策を示します。
    </p>
    <figure>
      <a
        href="/security/attack-defenses-20261208.webp"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="多層防御の概念図を拡大して見る"
      >
        <img
          src="/security/attack-defenses-20261208.webp"
          alt="想定する攻撃と対策。なりすましにはCMSの多要素認証・IP制限、SQLインジェクションにはSQL文と入力値の分離、XSSにはHTMLのエスケープ・CSP、プロンプトインジェクションには指示と資料の分離・AI提案の検証、他組織データの不正取得にはAPIでの対象と権限の照合。適用範囲は機能・設定によって異なる。"
          width="1536"
          height="1024"
          loading="lazy"
          decoding="async"
        >
      </a>
      <figcaption>
        CMSの多要素認証・IP制限はサイト別に設定します。AI提案の形式・参照先・権限の検証はCMS・LINEの対象機能で行います。図を選ぶと拡大できます。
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
