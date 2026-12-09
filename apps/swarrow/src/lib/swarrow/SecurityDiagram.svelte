<script lang="ts">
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
  const illustrations = {
    identity: {
      width: 397,
      height: 143,
      alt: "パスワード、認証アプリ、許可されたネットワークを組み合わせる図",
    },
    sql: {
      width: 388,
      height: 147,
      alt: "SQLテンプレートと入力値を分けてデータベースへ渡す図",
    },
    xss: {
      width: 383,
      height: 130,
      alt: "HTMLのエスケープとCSPによるリソースの許可・禁止を示す図",
    },
    access: {
      width: 412,
      height: 132,
      alt: "APIで権限を照合し、組織Aのデータを許可、組織Bのデータを不許可にする図",
    },
    url: {
      width: 392,
      height: 127,
      alt: "公開URLへの接続を許可し、内部IPやメタデータへの接続を遮断する図",
    },
    dependency: {
      width: 392,
      height: 118,
      alt: "依存パッケージを点検し、修正版へ更新する図",
    },
  };
</script>

<div class="diagram">
  {#if kind === "prompt"}
    <svg
      class="prompt-diagram"
      viewBox="0 0 360 204"
      role="img"
      aria-label="運営側のルールを優先し、利用者の入力と参照資料・履歴の不正な指示を抑制して回答します。操作権限はAPI側で確認します。"
    >
      <defs>
        <linearGradient id="prompt-input-fill" x2="0" y2="1">
          <stop stop-color="#effaff" />
          <stop offset="1" stop-color="#d0edff" />
        </linearGradient>
        <linearGradient id="prompt-safe-fill" x2="0" y2="1">
          <stop stop-color="#fff" />
          <stop offset="1" stop-color="#e7fff3" />
        </linearGradient>
        <marker
          id="prompt-arrow-blue"
          markerWidth="6"
          markerHeight="6"
          refX="5"
          refY="3"
          orient="auto"
        >
          <path d="m0 0 6 3-6 3z" fill="#2189b4" />
        </marker>
        <marker
          id="prompt-arrow-green"
          markerWidth="6"
          markerHeight="6"
          refX="5"
          refY="3"
          orient="auto"
        >
          <path d="m0 0 6 3-6 3z" fill="#0b9b71" />
        </marker>
      </defs>
      <g
        fill="none"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path
          d="M130 83h15q6 0 6 6v9h10"
          stroke="#2189b4"
          marker-end="url(#prompt-arrow-blue)"
        />
        <path
          d="M130 149h15q6 0 6-6v-21h10"
          stroke="#2189b4"
          marker-end="url(#prompt-arrow-blue)"
        />
        <path
          d="M189 44v30"
          stroke="#0b9b71"
          marker-end="url(#prompt-arrow-green)"
        />
        <path
          d="M216 108h26"
          stroke="#0b9b71"
          marker-end="url(#prompt-arrow-green)"
        />
      </g>
      <g stroke="#173d55" stroke-width="2">
        <rect
          x="144"
          y="4"
          width="212"
          height="40"
          rx="8"
          fill="url(#prompt-input-fill)"
        />
        <rect
          x="4"
          y="58"
          width="126"
          height="50"
          rx="8"
          fill="url(#prompt-input-fill)"
        />
        <rect
          x="4"
          y="124"
          width="126"
          height="50"
          rx="8"
          fill="url(#prompt-safe-fill)"
        />
        <rect
          x="162"
          y="76"
          width="54"
          height="64"
          rx="8"
          fill="url(#prompt-input-fill)"
        />
        <rect
          x="244"
          y="76"
          width="112"
          height="64"
          rx="8"
          fill="url(#prompt-safe-fill)"
        />
        <rect
          x="144"
          y="166"
          width="212"
          height="34"
          rx="8"
          fill="url(#prompt-safe-fill)"
        />
      </g>
      <g fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round">
        <path
          d="M151 8h194M11 62h108M11 128h108M168 80h41M251 80h98M151 170h198"
        />
      </g>
      <g fill="#102d43" text-anchor="middle" font-weight="700">
        <text x="252" y="31" font-size="18">運営側のルール</text>
        <text x="67" y="89" font-size="18">利用者の入力</text>
        <text x="67" y="155" font-size="16">参照資料・履歴</text>
        <text x="189" y="118" font-size="26" font-weight="800">AI</text>
        <text x="300" y="101" font-size="16">許可範囲で</text>
        <text x="300" y="127" font-size="22" font-weight="800">回答</text>
        <text x="251" y="189" font-size="16">操作権限はAPIで確認</text>
      </g>
    </svg>
  {:else}
    <img
      src={`/security/parts/defense-${kind}.webp`}
      alt={illustrations[kind].alt}
      width={illustrations[kind].width}
      height={illustrations[kind].height}
      loading="lazy"
      decoding="async"
    >
  {/if}
</div>

<style>
  .diagram {
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 0;
  }
  img,
  .prompt-diagram {
    display: block;
    width: 100%;
    max-width: 360px;
    height: auto;
  }
  .prompt-diagram {
    overflow: visible;
  }
  @media (max-width: 600px) {
    img {
      max-width: 100%;
    }
  }
</style>
