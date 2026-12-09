<script lang="ts">
  import ArrowBigRight from "@lucide/svelte/icons/arrow-big-right";
  import SecurityDiagram from "./SecurityDiagram.svelte";

  const defenses = [
    {
      kind: "identity",
      attack: ["なりすまし"],
      art: { width: 152, height: 134 },
      title: "多要素認証・IP制限",
      description: "CMSサイト別ポリシーで設定",
    },
    {
      kind: "sql",
      attack: ["SQL", "インジェクション"],
      art: { width: 150, height: 148 },
      title: "SQL文と入力値を分離",
      description: "パラメータバインド",
    },
    {
      kind: "xss",
      attack: ["XSS"],
      art: { width: 139, height: 126 },
      title: "HTMLのエスケープ・CSP",
      description: "不正なスクリプトの実行を抑制",
    },
    {
      kind: "prompt",
      attack: ["プロンプト", "インジェクション"],
      art: { width: 144, height: 140 },
      title: "不正な指示の影響を抑制",
      description: "利用者の入力・資料を運営側のルールと分離",
    },
    {
      kind: "access",
      attack: ["他組織データの", "不正取得"],
      art: { width: 142, height: 132 },
      title: "APIで対象と権限を照合",
      description: "組織・サイト・役割に応じて制限",
    },
    {
      kind: "url",
      attack: ["不正URLによる", "内部接続"],
      art: { width: 110, height: 108 },
      title: "接続先を検査し内部IPを遮断",
      description: "転送先も再確認し、DNSの検査結果を接続に使用",
    },
    {
      kind: "dependency",
      attack: ["脆弱な", "ライブラリ"],
      art: { width: 118, height: 116 },
      title: "依存を点検し修正版へ更新",
      description: "HTML処理・CMS開発用WebSocketの依存を更新",
    },
  ] as const;
  const operations = [
    { label: "操作ログ", art: "operation-log", width: 85, height: 88 },
    {
      label: "監視・障害通知",
      art: "operation-monitor",
      width: 104,
      height: 102,
    },
    {
      label: "DBバックアップ",
      art: "operation-backup",
      width: 114,
      height: 101,
    },
  ];
</script>

<section class="layered-security" aria-labelledby="layered-security-title">
  <div class="container">
    <h2 id="layered-security-title">複数の対策を重ねる多層防御</h2>
    <p class="lead">
      なりすまし、不正な入力、AIへの不正な指示などに対し、認証、入力・出力の処理、APIでの権限確認を組み合わせます。外部URLの接続先検証や依存ライブラリの更新も含め、機能ごとの対策を示します。
    </p>
    <ul class="defenses" aria-label="想定する攻撃と具体的な対策">
      {#each defenses as defense (defense.kind)}
        <li class="defense-row">
          <div class="attack">
            <span class="attack-icon" aria-hidden="true"
              ><img
                src={`/security/parts/attack-${defense.kind}.webp`}
                width={defense.art.width}
                height={defense.art.height}
                alt=""
                loading="lazy"
                decoding="async"
              ></span
            >
            <span class="attack-name">
              {#each defense.attack as part (part)}
                <span>{part}</span>
              {/each}
            </span>
          </div>
          <span class="connector" aria-hidden="true"
            ><ArrowBigRight
              size={28}
              fill="currentColor"
              strokeWidth={0}
            /></span
          >
          <div class="protection">
            <div class="copy">
              <h3>{defense.title}</h3>
              <p>{defense.description}</p>
              {#if defense.kind === "url"}
                <span class="scope">robots.txt確認にも適用</span>
              {/if}
            </div>
            <SecurityDiagram kind={defense.kind} />
          </div>
        </li>
      {/each}
    </ul>
    <ul class="operations" aria-label="運用を支える対策">
      {#each operations as operation (operation.label)}
        <li>
          <img
            src={`/security/parts/${operation.art}.webp`}
            width={operation.width}
            height={operation.height}
            alt=""
            loading="lazy"
            decoding="async"
          >
          <span>{operation.label}</span>
        </li>
      {/each}
    </ul>
  </div>
</section>

<style>
  .layered-security {
    --security-title-size: 1.375rem;
    --security-copy-size: 1rem;
    padding-block: clamp(40px, 5vw, 72px);
    background: #f5f9fc;
    color: var(--sc-navy);
  }
  .container {
    box-sizing: border-box;
    width: min(1224px, calc(100% - 48px));
    margin-inline: auto;
    padding: clamp(24px, 3vw, 36px);
    border: 1px solid #fff;
    border-radius: 24px;
    background: linear-gradient(145deg, #edf7ff 0, #fff 28%, #fff 80%, #f2f8ff);
    box-shadow:
      0 16px 40px -24px #234a6b52,
      0 2px 6px #234a6b0a;
  }
  h2 {
    margin: 0;
    font-size: clamp(1.4rem, 2.8vw, 2rem);
    font-weight: 800;
    line-height: 1.5;
    letter-spacing: -0.025em;
  }
  .lead {
    max-width: 75ch;
    margin: 16px 0 0;
    font-size: 1rem;
    line-height: 1.85;
    color: var(--sc-text-secondary);
  }
  .defenses {
    display: grid;
    gap: 14px;
    margin: 28px 0 0;
    padding: 0;
    list-style: none;
  }
  .defense-row {
    display: grid;
    grid-template-columns: 320px 24px minmax(0, 1fr);
    align-items: stretch;
    gap: 10px;
  }
  .attack {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 16px 18px;
    border: 1px solid #d1e9fb;
    border-radius: 16px;
    background: linear-gradient(145deg, #e7f5ff, #c4e5fd 85%);
    box-shadow:
      inset 0 1px 0 #ffffffd9,
      0 3px 5px -4px #26659d52;
  }
  .attack-icon {
    display: flex;
    flex: 0 0 auto;
    order: 1;
  }
  .attack-icon img {
    display: block;
    width: 96px;
    height: 96px;
    object-fit: contain;
  }
  .attack-name {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    font-size: var(--security-title-size);
    font-weight: 800;
    line-height: 1.6;
    letter-spacing: -0.035em;
  }
  .attack-name span {
    white-space: nowrap;
  }
  .connector {
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #08af7f;
    filter: drop-shadow(0 2px 1px #087e5d1a);
  }
  .connector :global(svg) {
    flex: 0 0 auto;
    width: 32px;
    height: 32px;
  }
  .protection {
    display: grid;
    grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
    align-items: center;
    gap: 16px;
    min-width: 0;
    min-height: 148px;
    box-sizing: border-box;
    padding: 16px 20px;
    border: 1px solid #c0efde;
    border-radius: 16px;
    background: linear-gradient(125deg, #e3fbef, #cef7e7 70%, #c4f3e1);
    box-shadow:
      inset 0 1px 0 #ffffffd9,
      0 3px 5px -4px #1389684d;
  }
  .copy {
    min-width: 0;
  }
  h3 {
    margin: 0;
    color: #071e3b;
    font-size: var(--security-title-size);
    font-weight: 800;
    line-height: 1.55;
    letter-spacing: -0.035em;
    text-wrap: pretty;
  }
  .copy p {
    display: inline-block;
    margin: 8px 0 0;
    padding: 6px 10px;
    border: 1px solid #ffffffb3;
    border-radius: 10px;
    background: #ffffffd9;
    color: #243c53;
    font-size: var(--security-copy-size);
    font-weight: 600;
    line-height: 1.75;
    box-shadow: 0 2px 3px #208b6808;
  }
  .scope {
    display: table;
    margin-top: 6px;
    padding: 3px 10px;
    border: 1px solid #a9ceef;
    border-radius: 8px;
    background: linear-gradient(#ebf6ff, #d2eaff);
    color: #174f83;
    font-size: 0.875rem;
    font-weight: 700;
    line-height: 1.6;
  }
  .operations {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
    margin: 20px 0 0;
    padding: 18px 16px;
    border: 1px solid #c1dcf1;
    border-radius: 16px;
    background: linear-gradient(115deg, #f2f9ff, #e4f2ff);
    box-shadow: inset 0 1px 0 #fff;
    list-style: none;
  }
  .operations li {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    font-size: 1.125rem;
    font-weight: 800;
    line-height: 1.65;
    letter-spacing: -0.02em;
  }
  .operations li + li {
    border-left: 1px solid #bcd6eb;
  }
  .operations img {
    flex: 0 0 auto;
    width: 52px;
    height: 52px;
    object-fit: contain;
  }
  @media (max-width: 1100px) {
    .layered-security {
      --security-title-size: 1.25rem;
    }
    .defense-row {
      grid-template-columns: 192px 20px minmax(0, 1fr);
      gap: 8px;
    }
    .attack {
      flex-direction: column;
      justify-content: center;
      padding: 20px 14px;
      text-align: center;
    }
    .attack-name {
      align-items: center;
    }
    .attack-icon img {
      width: 72px;
      height: 72px;
    }
    .protection {
      grid-template-columns: minmax(0, 1fr);
      gap: 14px;
      padding: 20px;
    }
  }
  @media (max-width: 760px) {
    .layered-security {
      --security-copy-size: 0.9375rem;
    }
    .container {
      width: calc(100% - 32px);
      padding: 24px 16px;
      border-radius: 20px;
    }
    .defenses {
      gap: 18px;
      margin-top: 24px;
    }
    .defense-row {
      grid-template-columns: minmax(0, 1fr);
      gap: 0;
      filter: drop-shadow(0 3px 4px #163d5b0a);
    }
    .attack {
      flex-direction: row;
      justify-content: space-between;
      padding: 10px 16px;
      text-align: left;
      border-radius: 14px 14px 0 0;
    }
    .attack-icon img {
      width: 48px;
      height: 48px;
    }
    .attack-name {
      display: block;
      line-height: 1.5;
    }
    .connector {
      display: none;
    }
    .protection {
      gap: 16px;
      min-height: auto;
      padding: 16px;
      border-top: 0;
      border-radius: 0 0 14px 14px;
    }
    h3 {
      letter-spacing: -0.04em;
    }
    .copy p {
      margin-top: 7px;
    }
    .operations {
      gap: 0;
      padding: 16px 0;
      border-radius: 14px;
    }
    .operations li {
      flex-direction: column;
      gap: 8px;
      padding-inline: 6px;
      font-size: 0.875rem;
      line-height: 1.6;
      text-align: center;
      text-wrap: balance;
    }
    .operations img {
      width: 44px;
      height: 44px;
    }
  }
</style>
