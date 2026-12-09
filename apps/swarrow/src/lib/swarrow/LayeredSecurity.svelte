<script lang="ts">
  import {
    Activity,
    ArrowRight,
    Boxes,
    CodeXml,
    Database,
    DatabaseBackup,
    FileText,
    FolderLock,
    Globe,
    MessageSquareWarning,
    UserRound,
  } from "@lucide/svelte";
  import SecurityDiagram from "./SecurityDiagram.svelte";

  const defenses = [
    {
      kind: "identity",
      attack: ["なりすまし"],
      icon: UserRound,
      title: "多要素認証・IP制限",
      description: "CMSサイト別ポリシーで設定",
    },
    {
      kind: "sql",
      attack: ["SQL", "インジェクション"],
      icon: Database,
      title: "SQL文と入力値を分離",
      description: "パラメータバインド",
    },
    {
      kind: "xss",
      attack: ["XSS"],
      icon: CodeXml,
      title: "HTMLのエスケープ・CSP",
      description: "不正なスクリプトの実行を抑制",
    },
    {
      kind: "prompt",
      attack: ["プロンプト", "インジェクション"],
      icon: MessageSquareWarning,
      title: "指示と参照資料を分離",
      description: "AI提案の形式・参照先・操作権限を検証",
    },
    {
      kind: "access",
      attack: ["他組織データの", "不正取得"],
      icon: FolderLock,
      title: "APIで対象と権限を照合",
      description: "組織・サイト・役割に応じて制限",
    },
    {
      kind: "url",
      attack: ["不正URLによる", "内部接続"],
      icon: Globe,
      title: "接続先を検査し内部IPを遮断",
      description: "転送先も再確認し、DNSの検査結果を接続に使用",
    },
    {
      kind: "dependency",
      attack: ["脆弱な", "ライブラリ"],
      icon: Boxes,
      title: "依存を点検し修正版へ更新",
      description: "HTML処理・CMS開発用WebSocketの依存を更新",
    },
  ] as const;
  const operations = [
    { label: "操作ログ", icon: FileText },
    { label: "監視・障害通知", icon: Activity },
    { label: "DBバックアップ", icon: DatabaseBackup },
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
        {@const Icon = defense.icon}
        <li class="defense-row">
          <div class="attack">
            <span class="attack-icon" aria-hidden="true"
              ><Icon size={32} strokeWidth={1.6} /></span
            >
            <span class="attack-name">
              {#each defense.attack as part (part)}
                <span>{part}</span>
              {/each}
            </span>
          </div>
          <span class="connector" aria-hidden="true"
            ><ArrowRight size={22} /></span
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
        {@const Icon = operation.icon}
        <li>
          <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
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
    grid-template-columns: 168px 22px minmax(0, 1fr);
    align-items: stretch;
    gap: 10px;
  }
  .attack {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 16px;
    border: 1px solid #c3e1f4;
    border-radius: 12px;
    background: #dff0fc;
    text-align: center;
  }
  .attack-icon {
    display: flex;
    flex: 0 0 auto;
    color: #23577b;
  }
  .attack-name {
    display: flex;
    flex-direction: column;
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
    padding: 16px 20px;
    border: 1px solid #c6e9dd;
    border-radius: 12px;
    background: #e5f7ef;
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
    background: #fff;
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
  .operations :global(svg) {
    flex: 0 0 auto;
    color: #2366a0;
  }
  @media (max-width: 1000px) {
    .defense-row {
      grid-template-columns: 148px 18px minmax(0, 1fr);
      gap: 8px;
    }
    .attack {
      flex-direction: column;
      justify-content: center;
      gap: 8px;
      text-align: center;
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
    .attack-icon :global(svg) {
      width: 24px;
      height: 24px;
    }
    .attack-name {
      flex-direction: row;
      flex-wrap: wrap;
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
