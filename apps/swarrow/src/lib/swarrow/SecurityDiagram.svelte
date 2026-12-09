<script lang="ts">
  import {
    ArrowRight,
    Bot,
    Boxes,
    Check,
    CircleCheck,
    CircleSlash,
    ClipboardCheck,
    CodeXml,
    Database,
    FileText,
    Folder,
    Globe,
    LockKeyhole,
    Network,
    Plus,
    RefreshCw,
    ShieldCheck,
    Smartphone,
    UserRound,
  } from "@lucide/svelte";

  let {
    kind,
  }: {
    kind:
      | "identity"
      | "sql"
      | "xss"
      | "prompt"
      | "access"
      | "url"
      | "dependency";
  } = $props();
  const descriptions = {
    identity: "パスワード、多要素認証、許可されたネットワークを組み合わせる",
    sql: "SQLテンプレートと入力値を分けてデータベースへ渡す",
    xss: "HTMLをエスケープし、CSPで実行できるリソースを制限する",
    prompt: "指示と参照資料を分け、AI提案の形式・参照先・操作権限を検証する",
    access: "APIで権限を照合し、許可された組織のデータだけにアクセスする",
    url: "公開URLへの接続を許可し、内部IPやメタデータへの接続を遮断する",
    dependency: "依存パッケージの脆弱性を点検し、修正版へ更新する",
  };
</script>

<div class="diagram" role="img" aria-label={descriptions[kind]}>
  {#if kind === "identity"}
    <div class="identity flow" aria-hidden="true">
      <div class="node blue">
        <UserRound size={22} strokeWidth={1.6} />
        <span class="password">••••••</span><span>パスワード</span>
      </div>
      <Plus size={14} />
      <div class="node blue">
        <Smartphone size={32} strokeWidth={1.6} />
        <span class="otp">123456</span><span>認証アプリ</span>
      </div>
      <Plus size={14} />
      <div class="node white">
        <Network size={28} strokeWidth={1.6} />
        <span>許可された<br>ネットワーク</span>
      </div>
    </div>
  {:else if kind === "sql"}
    <div class="sql flow" aria-hidden="true">
      <div class="input-stack">
        <div class="payload blue">
          <strong>SQLテンプレート</strong><code>SELECT … WHERE ID = ?</code>
        </div>
        <div class="payload green"><strong>入力値</strong><code>123</code></div>
      </div>
      <ArrowRight size={20} />
      <div class="database-symbol">
        <Database size={44} strokeWidth={1.6} /><span>DB</span>
      </div>
    </div>
  {:else if kind === "xss"}
    <div class="xss flow" aria-hidden="true">
      <div class="node blue escaped">
        <CodeXml size={26} strokeWidth={1.6} /><code>{"&lt;script&gt;"}</code>
      </div>
      <ArrowRight size={18} />
      <div class="policy white">
        <strong>CSP</strong>
        <span class="check-line"
          ><CircleCheck size={16} />許可するリソース</span
        >
        <span class="check-line denied"
          ><CircleSlash size={16} />禁止するリソース</span
        >
      </div>
    </div>
  {:else if kind === "prompt"}
    <div class="prompt flow" aria-hidden="true">
      <div class="input-stack">
        <div class="input-label blue">
          <FileText size={18} /><span>指示</span>
        </div>
        <div class="input-label green">
          <FileText size={18} /><span>参照資料</span>
        </div>
      </div>
      <ArrowRight size={16} />
      <div class="ai"><Bot size={26} strokeWidth={1.6} /><span>AI</span></div>
      <ArrowRight size={16} />
      <div class="policy white">
        <span class="check-line"><Check size={14} />提案の形式</span>
        <span class="check-line"><Check size={14} />参照先</span>
        <span class="check-line"><Check size={14} />操作権限</span>
      </div>
    </div>
  {:else if kind === "access"}
    <div class="access flow" aria-hidden="true">
      <div class="input-stack">
        <div class="input-label blue">
          <Folder size={20} /><span>組織Aのデータ</span>
        </div>
        <div class="input-label gray">
          <Folder size={20} /><span>組織Bのデータ</span>
        </div>
      </div>
      <ArrowRight size={16} />
      <div class="ai">
        <ShieldCheck size={26} strokeWidth={1.6} /><span>API</span>
      </div>
      <ArrowRight size={16} />
      <div class="input-stack decisions">
        <div class="decision allowed">
          <CircleCheck size={18} /><span>許可</span>
        </div>
        <div class="decision denied">
          <CircleSlash size={18} /><span>不許可</span>
        </div>
      </div>
    </div>
  {:else if kind === "url"}
    <div class="urls" aria-hidden="true">
      <div class="url-line">
        <div class="input-label white">
          <Globe size={18} /><span>公開URL</span>
        </div>
        <ArrowRight size={18} />
        <div class="decision allowed">
          <CircleCheck size={18} /><span>許可</span>
        </div>
      </div>
      <div class="url-line">
        <div class="input-label white">
          <LockKeyhole size={18} /><span>内部IP・メタデータ</span>
        </div>
        <ArrowRight size={18} />
        <div class="decision denied">
          <CircleSlash size={18} /><span>遮断</span>
        </div>
      </div>
    </div>
  {:else}
    <div class="dependency flow" aria-hidden="true">
      <div class="node blue">
        <Boxes size={32} strokeWidth={1.6} /><span>パッケージ</span>
      </div>
      <ArrowRight size={16} />
      <div class="node white">
        <ClipboardCheck size={30} strokeWidth={1.6} /><span>依存の点検</span>
      </div>
      <ArrowRight size={16} />
      <div class="node white update">
        <RefreshCw size={30} strokeWidth={1.8} /><span>修正版へ更新</span>
      </div>
    </div>
  {/if}
</div>

<style>
  .diagram {
    min-width: 0;
    color: #183f5e;
    font-size: 0.75rem;
    font-weight: 500;
    line-height: 1.5;
  }
  .node,
  .payload,
  .policy,
  .input-label,
  .decision {
    box-sizing: border-box;
  }
  .flow {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }
  .flow > :global(svg),
  .url-line > :global(svg) {
    flex: 0 0 auto;
    color: #3075a2;
  }
  .node {
    display: flex;
    flex: 1 1 0;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-width: 0;
    min-height: 92px;
    padding: 10px 8px;
    border: 1px solid #b6d7e8;
    border-radius: 9px;
    text-align: center;
  }
  .node > :global(svg),
  .database-symbol :global(svg) {
    color: #275e86;
    fill: #d4edfc;
  }
  .blue {
    background: #e5f3fe;
    border-color: #b6d7e8;
  }
  .green {
    background: #d9f3e8;
    border-color: #a9d9c8;
  }
  .gray {
    background: #edf1f4;
    border-color: #cbd6df;
    color: #5c6c7d;
  }
  .white {
    background: #fff;
  }
  .password,
  .otp {
    padding: 1px 8px;
    border: 1px solid #b6d7e8;
    border-radius: 4px;
    background: #fff;
    font-size: 0.75rem;
    letter-spacing: 0.08em;
    line-height: 1.5;
  }
  .input-stack {
    display: grid;
    flex: 1 1 auto;
    gap: 8px;
    min-width: 0;
  }
  .payload {
    display: grid;
    gap: 0;
    padding: 5px 8px;
    border-width: 1px;
    border-style: solid;
    border-radius: 7px;
  }
  strong {
    font-size: 0.75rem;
    font-weight: 700;
  }
  code {
    font-size: 0.75rem;
    overflow-wrap: anywhere;
  }
  .payload code {
    padding: 1px 4px;
    border-radius: 4px;
    background: #fff;
  }
  .database-symbol {
    display: grid;
    flex: 0 0 54px;
    justify-items: center;
    gap: 4px;
  }
  .policy {
    display: grid;
    flex: 1 1 auto;
    gap: 6px;
    min-width: 0;
    padding: 10px;
    border: 1px solid #b6d7e8;
    border-radius: 8px;
  }
  .check-line {
    display: flex;
    align-items: center;
    gap: 4px;
  }
  .check-line :global(svg) {
    flex: 0 0 auto;
    color: #20926b;
  }
  .denied {
    color: #a23b42;
  }
  .denied :global(svg) {
    color: #c7535a;
  }
  .escaped {
    flex-basis: 42%;
  }
  .input-label {
    display: flex;
    align-items: center;
    gap: 6px;
    min-height: 34px;
    padding: 6px 8px;
    border-width: 1px;
    border-style: solid;
    border-radius: 7px;
  }
  .input-label :global(svg) {
    flex: 0 0 auto;
  }
  .ai {
    display: grid;
    flex: 0 0 40px;
    justify-items: center;
    gap: 2px;
    font-size: 0.75rem;
    font-weight: 700;
  }
  .prompt,
  .access {
    gap: 5px;
  }
  .prompt .policy {
    flex: 1 1 0;
    padding: 8px;
  }
  .prompt .input-stack,
  .access .input-stack {
    flex: 1 1 0;
  }
  .decisions {
    max-width: 82px;
  }
  .decision {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-height: 34px;
    padding: 6px;
    border: 1px solid #b6d7e8;
    border-radius: 7px;
    background: #fff;
    font-weight: 700;
    white-space: nowrap;
  }
  .decision :global(svg) {
    flex: 0 0 auto;
  }
  .allowed {
    color: #17835f;
  }
  .allowed :global(svg) {
    color: #20926b;
  }
  .urls {
    display: grid;
    gap: 8px;
  }
  .url-line {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 18px 76px;
    align-items: center;
    gap: 8px;
  }
  .update :global(svg) {
    color: #20926b;
    fill: none;
  }
  @media (max-width: 600px) {
    .flow {
      gap: 6px;
    }
    .node {
      min-height: 88px;
      padding: 8px 5px;
    }
    .identity {
      gap: 4px;
    }
    .prompt,
    .access {
      gap: 3px;
    }
    .prompt .input-label,
    .access .input-label {
      gap: 4px;
      padding: 6px;
    }
    .prompt .policy {
      padding: 7px 5px;
    }
    .access .ai {
      flex-basis: 32px;
    }
  }
</style>
