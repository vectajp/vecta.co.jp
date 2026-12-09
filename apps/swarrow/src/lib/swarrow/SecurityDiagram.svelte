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
    prompt: {
      width: 411,
      height: 138,
      alt: "指示と参照資料を分け、AI提案の形式・参照先・操作権限を検証する図",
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
  <img
    src={`/security/parts/defense-${kind}.webp`}
    alt={illustrations[kind].alt}
    width={illustrations[kind].width}
    height={illustrations[kind].height}
    loading="lazy"
    decoding="async"
  >
</div>

<style>
  .diagram {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    min-width: 0;
  }
  img {
    display: block;
    width: 100%;
    max-width: 360px;
    height: auto;
  }
  @media (max-width: 1000px) {
    .diagram {
      justify-content: flex-start;
    }
  }
  @media (max-width: 600px) {
    img {
      max-width: 100%;
    }
  }
</style>
