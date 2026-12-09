<script lang="ts">
  import ArrowBigRight from "@lucide/svelte/icons/arrow-big-right";
  import SecurityDiagram from "./SecurityDiagram.svelte";

  const defenses = [
    {
      kind: "identity",
      attack: ["なりすまし"],
      art: { width: 132, height: 126 },
      title: "多要素認証・IP制限",
      description: "CMSサイト別ポリシーで設定",
    },
    {
      kind: "sql",
      attack: ["SQL", "インジェクション"],
      art: { width: 128, height: 140 },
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
      art: { width: 124, height: 132 },
      title: "指示と参照資料を分離",
      description: "AI提案の形式・参照先・操作権限を検証",
    },
    {
      kind: "access",
      attack: ["他組織データの", "不正取得"],
      art: { width: 119, height: 121 },
      title: "APIで対象と権限を照合",
      description: "組織・サイト・役割に応じて制限",
    },
    {
      kind: "url",
      attack: ["不正URLによる", "内部接続"],
      art: { width: 100, height: 108 },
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
      width: 91,
      height: 90,
    },
    { label: "DBバックアップ", art: "operation-backup", width: 85, height: 89 },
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
    font-size: clamp(1.4rem, 2.8vw, 2rem);
    line-height: 1.5;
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
    gap: 12px;
    margin: 28px 0 0;
    padding: 0;
    list-style: none;
  }
  .defense-row {
    display: grid;
    grid-template-columns: 250px 28px minmax(0, 1fr);
    align-items: stretch;
    gap: 10px;
  }
  .attack {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 14px;
    border: 1px solid #c3e1f4;
    border-radius: 12px;
    background: linear-gradient(125deg, #d7efff, #bee3fb);
    text-align: left;
  }
  .attack-icon {
    display: flex;
    flex: 0 0 auto;
    order: 1;
    color: #23577b;
  }
  .attack-icon img {
    display: block;
    width: 76px;
    height: 76px;
    object-fit: contain;
  }
  .attack-name {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    font-size: 0.9375rem;
    font-weight: 700;
    line-height: 1.65;
  }
  .connector {
    display: flex;
    align-items: center;
    justify-content: center;
    color: #159976;
  }
  .protection {
    display: grid;
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    align-items: center;
    gap: 24px;
    min-width: 0;
    padding: 14px 20px;
    border: 1px solid #c6e9dd;
    border-radius: 12px;
    background: linear-gradient(110deg, #dffaf0, #c1f3e1);
  }
  h3 {
    margin: 0;
    font-size: 1.125rem;
    font-weight: 700;
    line-height: 1.6;
  }
  .copy p {
    margin: 6px 0 0;
    color: var(--sc-text-secondary);
    font-size: 0.9375rem;
    line-height: 1.75;
  }
  .scope {
    display: inline-block;
    margin-top: 8px;
    padding: 2px 8px;
    border-radius: 5px;
    background: #d5eaff;
    color: #1e5792;
    font-size: 0.75rem;
    line-height: 1.65;
  }
  .operations {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
    margin: 16px 0 0;
    padding: 20px 16px;
    border: 1px solid #d4e4ef;
    border-radius: 12px;
    background: #f3f8ff;
    list-style: none;
  }
  .operations li {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    font-size: 1rem;
    font-weight: 600;
    line-height: 1.65;
  }
  .operations li + li {
    border-left: 1px solid #d4e4ef;
  }
  .operations img {
    flex: 0 0 auto;
    width: 48px;
    height: 48px;
    object-fit: contain;
  }
  @media (max-width: 1000px) {
    .defense-row {
      grid-template-columns: 164px 18px minmax(0, 1fr);
      gap: 8px;
    }
    .attack {
      flex-direction: column;
      justify-content: center;
      gap: 8px;
      text-align: center;
    }
    .attack-name {
      align-items: center;
    }
    .protection {
      grid-template-columns: minmax(0, 1fr);
      gap: 16px;
      padding: 20px;
    }
  }
  @media (max-width: 600px) {
    .container {
      width: calc(100% - 32px);
    }
    .defenses {
      gap: 20px;
      margin-top: 24px;
    }
    .defense-row {
      grid-template-columns: minmax(0, 1fr);
      gap: 0;
    }
    .attack {
      flex-direction: row;
      justify-content: flex-start;
      padding: 10px 16px;
      border-radius: 12px 12px 0 0;
      text-align: left;
    }
    .attack-icon img {
      width: 44px;
      height: 44px;
    }
    .attack-name {
      flex-direction: row;
      flex-wrap: wrap;
      align-items: flex-start;
    }
    .connector {
      display: none;
    }
    .protection {
      gap: 16px;
      padding: 16px;
      border-top: 0;
      border-radius: 0 0 12px 12px;
    }
    h3 {
      font-size: 1.0625rem;
    }
    .operations {
      gap: 8px;
      padding: 16px 8px;
    }
    .operations li {
      flex-direction: column;
      gap: 8px;
      padding-inline: 4px;
      font-size: 0.8125rem;
      text-align: center;
      text-wrap: balance;
    }
  }
</style>
