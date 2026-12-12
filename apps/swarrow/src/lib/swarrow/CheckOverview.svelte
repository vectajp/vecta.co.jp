<script lang="ts">
  import catalog from "./checkCatalogSummary.json";
</script>

<div class="check-overview">
  <details>
    <summary>
      現在の自動チェック {catalog.automatic_checks.length}種類を見る
    </summary>
    <ul>
      {#each catalog.automatic_checks as item (item.id)}
        <li>
          <strong>{item.title}</strong>
          <p>{item.method}</p>
        </li>
      {/each}
    </ul>
  </details>
  <a href="/cms/checks">全チェック項目・確認方法・公式出典を見る →</a>
</div>

<style>
  .check-overview {
    margin-block: 28px 24px;
    padding: clamp(18px, 3vw, 28px);
    border: 1px solid #c7d8e9;
    border-radius: 8px;
    background: #fff;
  }
  summary {
    cursor: pointer;
    font-size: 18px;
    font-weight: 700;
    line-height: 1.7;
  }
  ul {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px 32px;
    list-style: none;
    padding: 0;
    margin: 28px 0 0;
  }
  li {
    min-width: 0;
  }
  strong {
    font-size: 16px;
    line-height: 1.7;
  }
  p {
    margin: 6px 0 0;
    font-size: 14px;
    line-height: 1.9;
  }
  a {
    display: inline-block;
    margin-top: 20px;
    color: var(--sc-blue);
    text-decoration: underline;
    text-underline-offset: 4px;
    font-size: 16px;
    line-height: 1.8;
  }
  summary:focus-visible,
  a:focus-visible {
    outline: 3px solid var(--sc-blue);
    outline-offset: 4px;
  }
  @media (max-width: 700px) {
    ul {
      grid-template-columns: 1fr;
    }
    summary {
      font-size: 17px;
    }
  }
</style>
