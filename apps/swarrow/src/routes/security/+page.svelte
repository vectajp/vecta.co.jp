<script lang="ts">
  import {
    Database,
    FileCheck,
    History,
    KeyRound,
    ShieldCheck,
    Users,
  } from "@lucide/svelte";
  import IsmsCertification from "@vecta/site-content/IsmsCertification.svelte";
  import { site, siteName, siteOgImage } from "$lib/swarrow/content";
  import LayeredSecurity from "$lib/swarrow/LayeredSecurity.svelte";

  const title = `セキュリティ | ${siteName}`;
  const description =
    "Swarrowのセキュリティ対策。ISMS認証、多要素認証、IP制限、SQLインジェクション・XSS・プロンプトインジェクションへの対策、権限管理、監視、バックアップをご案内します。";
  const canonical = `${site}/security/`;
  const safeguards = [
    {
      icon: KeyRound,
      title: "多要素認証と接続元の制限",
      body: "CMSはサイトごとに多要素認証の必須化と接続元IPの許可範囲を設定できます。適用開始日の設定にも対応しています。",
      detail: "導入先の運用に合わせて設定",
    },
    {
      icon: Users,
      title: "業務に合わせた操作権限",
      body: "閲覧・編集・公開・管理の役割を分け、所属部署や担当記事に応じて操作できる範囲を管理します。",
      detail: "組織・サイト・所属・役割で制御",
    },
    {
      icon: FileCheck,
      title: "承認を経て記事を公開",
      body: "記事の作成と承認を分ける運用を設定できます。原稿の版を管理し、公開する内容と更新履歴を確認できます。",
      detail: "承認フローと版の管理",
    },
    {
      icon: History,
      title: "操作履歴を記録して確認",
      body: "操作者・日時・操作内容・対象の情報を記録します。管理者はサイト単位で監査ログをCSV出力できます。",
      detail: "記録・確認・提出までを支援",
    },
    {
      icon: ShieldCheck,
      title: "公開ページの安全対策",
      body: "ブラウザーが実行できるスクリプトや外部への接続を制限し、不正なスクリプトの実行や意図しない埋め込みを抑える設計です。",
      detail: "公開ページと管理画面の境界を保護",
    },
    {
      icon: Database,
      title: "バックアップと時点復旧",
      body: "業務データベースは日次の自動バックアップを7世代保持。時点を指定して復旧するためのログを7日間保持しています。",
      detail: "本番設定・実行履歴・一時DBへの復元を確認",
    },
  ];
  const requirements = [
    {
      title: "秘密情報・実行権限の管理",
      capability: "Google Secret Managerとサービスアカウントを利用",
      status: "本番設定確認",
      note: "管理APIとCMSの実行環境からSecret Managerを参照します。秘密情報へのアクセスはIAMで管理します。",
    },
    {
      title: "多要素認証・接続元制限",
      capability: "CMSのサイト別ポリシーで設定",
      status: "機能あり",
      note: "適用対象・許可IP・必須化の開始日は導入時に設定します。既存SSOへの接続は別途確認します。",
    },
    {
      title: "利用者の役割と権限の管理",
      capability: "役割・所属・対象サイトに応じた制御",
      status: "機能あり",
      note: "画面とAPIの両方で操作権限を確認します。",
    },
    {
      title: "SQLインジェクションへの対策",
      capability: "CMSのDB処理でSQL文と入力値を分離",
      status: "実装確認",
      note: "検索条件などの入力値はSQL文へ直接連結せず、パラメータとして渡します。SQLAlchemyのクエリ生成と値のバインドを利用します。",
    },
    {
      title: "XSS・不正スクリプトへの対策",
      capability: "HTMLのエスケープとCSPによる実行制限",
      status: "実装確認",
      note: "CMSのMarkdown内にある生のHTMLは実行せず、文字列のエスケープやURLの検証を行います。公開ページではCSPにより実行できるスクリプトを制限します。",
    },
    {
      title: "外部URLから内部への接続を制限",
      capability: "接続先IPの検査とDNSの検査結果を使った接続",
      status: "実装確認",
      note: "対象の本文・画像取得、robots.txt確認では、内部IPやクラウドのメタデータ宛ての接続を拒否します。リダイレクト先も検査し、DNSの検査後に別の接続先へすり替わるリスクを抑えます。",
    },
    {
      title: "プロンプトインジェクションへの対策",
      capability: "指示と参照資料を分離し、AI提案を検証",
      status: "実装確認",
      note: "回答生成では質問・検索資料・画像を参照情報として扱う指示を分離します。CMS・LINEのAI提案は出力形式・参照先・操作権限を検証し、保存・公開・配信は別の操作とします。不正な指示によるリスクを低減する対策です。",
    },
    {
      title: "操作ログの記録・提示",
      capability: "監査ログの記録とCSV出力",
      status: "機能あり",
      note: "保管期間と定期点検の方法は別途設計します。2年間保管などの条件は個別に確認します。",
    },
    {
      title: "バックアップ・復旧への備え",
      capability: "DBの日次7世代バックアップと7日間の復旧用ログ",
      status: "本番設定確認",
      note: "業務DBのバックアップを一時DBに復元し、主要データの読み取りを確認しています。ファイルの復旧、遠隔地保存、復旧時間は対象と条件を確認します。",
    },
    {
      title: "脆弱性の点検と是正",
      capability: "依存ライブラリと応答設定を点検する仕組み",
      status: "運用確認が必要",
      note: "ソースの依存と記録した実行環境の依存を分けて点検します。修正版への更新後は関連テストを実行します。実際の配備版との照合、OS全体の点検、第三者診断は別途確認します。",
    },
    {
      title: "監視・障害通知",
      capability: "死活・エラーログ・証明書期限の監視とメール通知",
      status: "本番設定確認",
      note: "外部HTTPSチェック、アラート条件、通知先の有効化を確認しています。監視対象と条件は機能ごとに設定します。有人保守は平日の営業時間内を基本とし、夜間休日の対応と復旧目標は個別に定めます。",
    },
  ];
</script>

{#snippet referenceList()}
  <ul class="references">
    <li>
      <a href="https://www.ipa.go.jp/security/vuln/websecurity/sitecheck.html"
        >IPA 安全なウェブサイトの運用管理に向けての20ヶ条</a
      >
    </li>
  </ul>
{/snippet}

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description}>
  <link rel="canonical" href={canonical}>
  <meta property="og:type" content="website">
  <meta property="og:title" content={title}>
  <meta property="og:description" content={description}>
  <meta property="og:url" content={canonical}>
  <meta property="og:image" content={`${site}${siteOgImage.path}`}>
  <meta property="og:site_name" content={siteName}>
</svelte:head>

<main class="security-page">
  <header class="intro">
    <div class="container intro-grid">
      <div>
        <h1>Swarrowのセキュリティ</h1>
        <p class="lead">
          チャットボット、AI電話、ホームページ、LINE運用。Swarrowの各機能を支える認証・権限、秘密情報の管理、監視・通知、バックアップをご案内します。
        </p>
        <p class="date">掲載情報の確認日：2026年12月9日</p>
      </div>
      <div class="certification-summary">
        <div class="certification-details">
          <figure class="certification-mark">
            <img
              src="/certifications/jqa-iso27001.jpg"
              alt="JQA ISO/IEC 27001認証登録マーク"
              width="236"
              height="295"
              decoding="async"
            >
            <figcaption>JQA-IM2262</figcaption>
          </figure>
          <div class="certification-copy">
            <p>運営会社Vectaの第三者認証</p>
            <strong>ISO/IEC 27001:2022</strong>
            <a href="#isms">ISMS登録番号 JQA-IM2262</a>
          </div>
        </div>
      </div>
    </div>
  </header>

  <LayeredSecurity />

  <section id="safeguards" class="section" aria-labelledby="safeguards-title">
    <div class="container">
      <h2 id="safeguards-title">日々の管理業務を守る対策</h2>
      <p class="section-lead">
        CMSの主な実装を確認した機能です。認証・接続元制限・承認の必須化などは、導入先の運用に合わせて設定します。
      </p>
      <div class="safeguard-grid">
        {#each safeguards as safeguard (safeguard.title)}
          <article class="safeguard">
            <safeguard.icon size={28} strokeWidth={1.7} aria-hidden="true" />
            <h3>{safeguard.title}</h3>
            <p>{safeguard.body}</p>
            <p class="detail">{safeguard.detail}</p>
          </article>
        {/each}
      </div>
      <div class="print-references">
        <h3>参考ガイドライン</h3>
        {@render referenceList()}
      </div>
    </div>
  </section>

  <section
    id="boundaries"
    class="section boundary-section"
    aria-labelledby="boundaries-title"
  >
    <div class="container">
      <h2 id="boundaries-title">クラウド基盤と具体的なセキュリティ対策</h2>
      <figure class="architecture-diagram">
        <a
          href="/security/security-controls-20261208-v2.webp"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="クラウド構成図を拡大して見る"
        >
          <img
            src="/security/security-controls-20261208-v2.webp"
            alt="Swarrowのセキュリティ構成。設定に応じた多要素認証・IP制限、Google Secret ManagerとIAM、APIでの組織・サイト・役割の権限確認、公開情報と申込情報の分離、Cloud Monitoringによる死活・エラーログ・証明書期限の監視とメール通知、業務DBの日次7世代バックアップと復旧ログ7日。Google Cloud・AWS・Azureを機能に応じて利用。"
            width="1536"
            height="1024"
            loading="lazy"
            decoding="async"
          >
        </a>
        <figcaption>
          認証、APIでの権限確認、秘密情報の管理、公開情報の分離、監視・通知を組み合わせた多層防御です。Google
          Cloud・AWS・Azureは機能に応じて利用しています。CMSの多要素認証の必須化やIP制限は設定に応じて適用します。図を選ぶと拡大できます。
        </figcaption>
      </figure>
      <div class="boundary-layout">
        <article class="boundary-copy">
          <h3>操作権限はサーバーでも確認</h3>
          <p>
            メニューの表示だけでなく、APIでも組織・サイト・ユーザーの権限を確認します。記事のIDやリクエストの送信先を変更した場合も、同じ権限確認を行う設計です。
          </p>
        </article>
        <article class="boundary-copy">
          <h3>秘密情報を専用サービスで管理</h3>
          <p>
            管理APIとCMSではGoogle Secret
            Managerを利用し、実行時に必要な秘密情報を参照します。IAMとサービスアカウントでアクセスを管理します。
          </p>
        </article>
        <article class="boundary-copy">
          <h3>稼働と異常を継続して監視</h3>
          <p>
            Cloud
            MonitoringでAPI・電話・管理画面・CMS配信元の死活を監視します。CMSでは応答内容と証明書期限も確認し、対象サービスのエラーログと合わせて異常時にメール通知する設定です。
          </p>
        </article>
      </div>
    </div>
  </section>

  <section
    id="requirements"
    class="section"
    aria-labelledby="requirements-title"
  >
    <div class="container">
      <h2 id="requirements-title">セキュリティ機能と対応範囲</h2>
      <p class="section-lead">
        Swarrowで利用できるセキュリティ機能と、導入内容に合わせて設計・確認する条件をご案内します。
      </p>
      <div class="requirement-list">
        {#each requirements as requirement (requirement.title)}
          <article class="requirement">
            <div>
              <h3>{requirement.title}</h3>
            </div>
            <div>
              <span
                class="status"
                class:needs-review={requirement.status === "個別設計" || requirement.status === "運用確認が必要"}
                >{requirement.status}</span
              >
              <p class="capability">{requirement.capability}</p>
              <p class="requirement-note">{requirement.note}</p>
            </div>
          </article>
        {/each}
      </div>
      <div class="contract-scope">
        <h3>案件ごとに設計・確認する条件</h3>
        <p>
          WAFの構成、自治体情報セキュリティクラウドとの接続、既存のシングルサインオン、ログの保管期間、遠隔地バックアップ、第三者診断、24時間の有人対応などは、仕様書と契約条件に合わせて確認します。
        </p>
        <p>
          対象機能・適用範囲・運用条件は、導入内容と契約に合わせて確認します。
        </p>
      </div>
    </div>
  </section>

  <section
    id="isms"
    class="section certification-section"
    aria-labelledby="isms-title"
  >
    <div class="container">
      <h2 id="isms-title">ISMS認証と確認できる根拠</h2>
      <IsmsCertification variant="details" />
      <p class="source">
        登録番号：JQA-IM2262 ·
        <a
          href="https://www.jqa.jp/cgi-bin/06manage/14_touroku/detail_j.html?reg_id=15376"
          >JQAの登録情報</a
        >
      </p>
      <p class="scope-note">
        ISMSは株式会社Vectaの情報セキュリティ管理の仕組みに対する認証です。製品の個別機能に対する脆弱性診断の結果とは区別してご案内します。
      </p>
      <div class="verified-record">
        <Database size={28} strokeWidth={1.6} aria-hidden="true" />
        <div>
          <h3>本番DBのバックアップと復元を確認</h3>
          <p>
            2026年12月9日に、日次バックアップ7世代・復旧用ログ7日間の設定と、直近7回の自動バックアップ成功を再確認しました。本番バックアップを一時DBへ復元し、主要テーブルと記事データを読み取り確認しています。一時DBは試験後に削除済みです。画像ファイルやアプリ全体の復旧、復旧時間の保証を含む試験ではありません。
          </p>
        </div>
      </div>
    </div>
  </section>

  <section
    id="references"
    class="section references-section"
    aria-labelledby="references-title"
  >
    <div class="container">
      <h2 id="references-title">参考ガイドラインと漏えい事例からの確認事項</h2>
      {@render referenceList()}
      <p class="scope-note">
        国内の公表事例から、認証の例外、侵入後の権限、クラウドの公開設定、バックアップの保護も確認対象としています。MFAが利用できることと全管理者に適用済みであること、バックアップの成功と本番の復旧試験の完了は、それぞれ区別します。
      </p>
      <ul class="references">
        <li>
          <a href="https://www.askullogist.co.jp/pdf/20251212.pdf"
            >アスクル 調査報告（2025年12月12日）</a
          >：MFAの例外アカウント、侵入後の監視、バックアップの暗号化・削除。
        </li>
        <li>
          <a
            href="https://www.asahigroup-holdings.com/newsroom/detail/20260218-0101.html"
            >アサヒグループ 調査・再発防止策（2026年2月18日）</a
          >：ネットワーク機器経由の侵入と管理者権限の奪取。
        </li>
        <li>
          <a
            href="https://www.timesmobi.co.jp/news/2026/10/bca8b21d0fc52c552c3ac8e04a631177ef4cd31c.html"
            >タイムズカー 調査報告（2026年10月23日）</a
          >：Webシステムの脆弱性悪用。具体的な攻撃手法は非公表です。
        </li>
        <li>
          <a href="https://global.toyota/jp/newsroom/corporate/39241571.html"
            >トヨタ クラウド設定の報告（2023年5月31日）</a
          >：過去の設定不備の事例として、公開範囲と継続的な設定点検を確認。
        </li>
      </ul>
    </div>
  </section>
</main>

<style>
  .security-page {
    background: #fff;
    color: var(--sc-navy);
  }
  .container {
    width: min(1160px, calc(100% - 48px));
    margin-inline: auto;
  }
  .intro {
    padding: 60px 0 28px;
    background: #edf6fd;
  }
  .intro-grid {
    display: grid;
    grid-template-columns: 1.6fr 1fr;
    align-items: center;
    gap: 48px;
  }
  h1,
  h2,
  h3,
  p,
  figure {
    margin: 0;
  }
  h1 {
    font-size: clamp(30px, 3.5vw, 44px);
    line-height: 1.45;
  }
  h2 {
    font-size: clamp(25px, 2.5vw, 34px);
    line-height: 1.5;
  }
  h3 {
    font-size: 20px;
    line-height: 1.6;
  }
  p {
    line-height: 1.9;
  }
  .lead {
    margin-top: 20px;
    font-size: 17px;
  }
  .date {
    margin-top: 16px;
    color: var(--sc-text-secondary);
    font-size: 13px;
  }
  .certification-summary {
    display: grid;
    justify-items: start;
    gap: 6px;
    padding: 24px 28px;
    background: #fff;
    border: 1px solid #d4e4f0;
    border-radius: 12px;
  }
  .certification-details {
    display: flex;
    align-items: center;
    gap: 18px;
  }
  .certification-mark {
    width: 76px;
    flex-shrink: 0;
  }
  .certification-mark img {
    display: block;
    width: 100%;
    height: auto;
  }
  .certification-mark figcaption {
    margin-top: 6px;
    font-size: 11px;
    text-align: center;
    white-space: nowrap;
  }
  .certification-copy {
    display: grid;
    gap: 6px;
    min-width: 0;
  }
  .certification-summary p {
    font-size: 14px;
    color: var(--sc-text-secondary);
  }
  .certification-summary strong {
    font-size: clamp(18px, 2vw, 24px);
  }
  .certification-summary a {
    font-size: 13px;
  }
  .security-page a {
    color: #1e5b94;
    text-decoration: underline;
    text-underline-offset: 4px;
  }
  .section {
    padding-block: 60px;
    scroll-margin-top: 120px;
  }
  .section-lead {
    max-width: 65em;
    margin-top: 16px;
    color: var(--sc-text-secondary);
  }
  .safeguard-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    margin-top: 32px;
  }
  .safeguard {
    display: flex;
    flex-direction: column;
    align-items: start;
    padding: 28px 24px 20px;
    border: 1px solid var(--sc-border);
    border-radius: 12px;
  }
  .safeguard :global(svg) {
    color: #2866a0;
    margin-bottom: 16px;
  }
  .safeguard h3 {
    font-size: 19px;
    margin-bottom: 12px;
  }
  .safeguard p {
    font-size: 15px;
  }
  .safeguard .detail {
    margin-top: auto;
    padding-top: 20px;
    color: #315b78;
    font-size: 13px;
    font-weight: 600;
  }
  .boundary-section {
    background: #f2f7fa;
  }
  .boundary-layout {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 32px;
    margin-top: 28px;
    align-items: start;
  }
  .boundary-copy p {
    margin-top: 8px;
    color: var(--sc-text-secondary);
    font-size: 15px;
  }
  .architecture-diagram {
    margin-top: 28px;
    padding: 20px;
    background: #fff;
    border: 1px solid var(--sc-border);
    border-radius: 12px;
    break-inside: avoid;
  }
  .architecture-diagram img {
    display: block;
    width: 100%;
    height: auto;
  }
  .architecture-diagram figcaption {
    margin-top: 16px;
    font-size: 14px;
    line-height: 1.8;
    color: var(--sc-text-secondary);
  }
  .requirement-list {
    margin-top: 32px;
    border-top: 1px solid var(--sc-border);
  }
  .requirement {
    display: grid;
    grid-template-columns: 0.85fr 1.4fr;
    gap: 32px;
    padding: 28px 0;
    border-bottom: 1px solid var(--sc-border);
  }
  .status {
    display: inline-block;
    padding: 3px 10px;
    border-radius: 4px;
    background: #e4f3eb;
    color: #1b5c3c;
    font-size: 12px;
    font-weight: 700;
  }
  .status.needs-review {
    background: #f3eee4;
    color: #6c4f18;
  }
  .capability {
    margin-top: 8px;
    font-weight: 700;
  }
  .requirement-note {
    color: var(--sc-text-secondary);
    font-size: 14px;
    margin-top: 6px;
  }
  .contract-scope {
    margin-top: 32px;
    padding: 24px;
    background: #f4f7fa;
    border-radius: 10px;
  }
  .contract-scope p {
    margin-top: 12px;
    font-size: 14px;
    color: var(--sc-text-secondary);
  }
  .certification-section {
    background: #f2f7fa;
  }
  .certification-section h2 {
    margin-bottom: 28px;
  }
  .source,
  .scope-note {
    font-size: 14px;
    color: var(--sc-text-secondary);
    margin-top: 20px;
  }
  .verified-record {
    display: flex;
    align-items: start;
    gap: 20px;
    margin-top: 32px;
    padding-top: 28px;
    border-top: 1px solid #ccdce8;
  }
  .verified-record :global(svg) {
    flex-shrink: 0;
    margin-top: 3px;
  }
  .verified-record p {
    margin-top: 8px;
    font-size: 14px;
    color: var(--sc-text-secondary);
  }
  .print-references {
    display: none;
  }
  .references-section {
    padding-block: 40px 56px;
  }
  .references-section h2 {
    font-size: 24px;
  }
  .references {
    margin: 20px 0 0;
    padding-left: 1.4em;
  }
  .references li {
    margin-top: 12px;
    font-size: 14px;
    line-height: 1.8;
  }
  @media (max-width: 900px) {
    .safeguard-grid {
      grid-template-columns: repeat(2, 1fr);
    }
    .intro-grid,
    .boundary-layout {
      gap: 28px;
    }
    .intro-grid {
      grid-template-columns: 1.3fr 1fr;
    }
  }
  @media (max-width: 600px) {
    h1 {
      font-size: 26px;
    }
    .intro {
      padding-top: 32px;
    }
    .intro-grid,
    .safeguard-grid,
    .boundary-layout,
    .requirement {
      grid-template-columns: 1fr;
    }
    .section {
      padding-block: 40px;
    }
    .certification-summary {
      padding: 20px;
    }
    .safeguard {
      padding: 24px;
    }
    .requirement {
      gap: 16px;
      padding-block: 24px;
    }
    .architecture-diagram {
      padding: 8px;
    }
    .verified-record {
      gap: 12px;
    }
  }
  @media print {
    .references-section {
      display: none;
    }
    .print-references {
      display: block;
      margin-top: 24px;
    }
    .print-references .references {
      margin-top: 10px;
    }

    :global(.lp header.sc-header),
    :global(.lp footer.vecta-footer) {
      display: none;
    }
    .container {
      width: 100%;
    }
    .intro {
      padding: 0 0 18px;
    }
    .intro-grid {
      grid-template-columns: 1.5fr 1fr;
      gap: 20px;
    }
    h1 {
      font-size: 24px;
    }
    h2 {
      font-size: 19px;
    }
    h3,
    .safeguard h3,
    .verified-record h3 {
      font-size: 14px;
    }
    p,
    .lead,
    .safeguard p,
    .boundary-copy p,
    .capability,
    .requirement-note,
    .contract-scope p,
    .source,
    .scope-note,
    .verified-record p,
    .references li {
      font-size: 10px;
      line-height: 1.65;
    }
    .section {
      padding-block: 24px;
    }
    .section-lead {
      margin-top: 10px;
    }
    .certification-summary {
      padding: 14px;
    }
    .certification-summary strong {
      font-size: 17px;
    }
    .certification-summary p,
    .certification-summary a,
    .date,
    .status {
      font-size: 10px;
    }
    .safeguard-grid {
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      margin-top: 18px;
    }
    .safeguard {
      padding: 16px 12px;
      break-inside: avoid;
    }
    .safeguard :global(svg) {
      width: 20px;
      height: 20px;
      margin-bottom: 10px;
    }
    .safeguard .detail {
      font-size: 9px;
      padding-top: 12px;
    }
    .boundary-layout {
      gap: 24px;
      margin-top: 18px;
    }
    .certification-mark {
      width: 44px;
    }
    .architecture-diagram {
      padding: 12px;
    }
    .architecture-diagram figcaption {
      font-size: 10px;
    }
    .requirement {
      padding-block: 16px;
      gap: 24px;
      break-inside: avoid;
    }
    .contract-scope {
      padding: 16px;
      margin-top: 20px;
      break-inside: avoid;
    }
    .security-page :global(.certification) {
      font-size: 11px;
    }
    .security-page :global(.certification h3) {
      font-size: 15px;
    }
    .security-page :global(.certification dl) {
      gap: 6px;
      margin-top: 12px;
    }
    .security-page :global(.certification figure),
    .security-page :global(.certification img) {
      width: 82px;
    }
    .security-page :global(.certification figure) {
      flex-basis: 82px;
    }
    .security-page :global(.certification figcaption) {
      font-size: 10px;
    }
    h2,
    h3 {
      break-after: avoid;
    }
  }
</style>
