<a
  class="accessibility-badge"
  href="#site-accessibility-title"
  aria-label="アクセシビリティ対応の自動チェックとAI修正支援を見る"
>
  <img
    src="/cms/accessibility-ai-badge-v2.webp"
    alt="総務省ガイドラインに沿ったアクセシビリティ対応支援AI内蔵。自動チェック・修正支援"
    width="640"
    height="640"
  >
</a>

<style>
  .accessibility-badge {
    display: block;
    flex: 0 0 200px;
    width: 200px;
    border-radius: 50%;
  }
  img {
    display: block;
    width: 100%;
    height: auto;
    object-fit: contain;
    filter: drop-shadow(0 4px 8px rgba(9, 32, 69, 0.12));
  }
  .accessibility-badge:hover img {
    filter: drop-shadow(0 5px 12px rgba(9, 32, 69, 0.22));
  }
  .accessibility-badge:focus-visible {
    outline: 3px solid var(--sc-blue);
    outline-offset: 3px;
  }
  @media (max-width: 860px) {
    .accessibility-badge {
      flex-basis: 180px;
      width: 180px;
    }
  }
</style>
