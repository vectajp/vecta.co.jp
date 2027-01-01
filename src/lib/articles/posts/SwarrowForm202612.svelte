<script lang="ts">
  import { siteHref } from '$lib/vecta/links'
  import ProductFigure from '../ProductFigure.svelte'
</script>

<div class="article-body">
  <p>
    株式会社Vectaは、自治体向け電子申請システム「SwarrowForm」を開発しました。住民はスマートフォンで記入例を見ながら申請でき、職員はホームページやLINEなど、複数の窓口から届いた申請を一つの受付箱で管理できます。
  </p>
  <h2>手続きの名前が分からなくても、相談から申請へ</h2>
  <p>
    例えば、地域の集まりで会議室を借りたいとき。住民が「施設を利用したい」とSwarrowChatに入力すると、会議室や体育館などの申請候補が表示されます。申請書を開いたあとでも、分からない点をチャットで質問して、入力に戻れます。
  </p>
  <p>
    「利用目的」には、どのくらい詳しく書けばいいのでしょうか。入力欄のそばでヒントを開くと、書いてほしい内容と記入例を確認できます。
  </p>
  <div class="pair">
    <ProductFigure
      src="/article/swarrowform-chat.png"
      width={390}
      height={844}
      alt="チャットに表示された施設利用の申請候補と、入力中の手続きに戻るボタン"
      caption="チャットから必要な手続きを選ぶ画面"
    />
    <ProductFigure
      src="/article/swarrowform-help.png"
      width={390}
      height={840}
      alt="会議室の利用目的に関する説明と記入例を表示したフォーム"
      caption="入力欄で記入例を確認する画面"
    />
  </div>
  <h2>受付経路が違っても、担当者と審査状況を一緒に確認</h2>
  <p>
    市民講座の申し込みをホームページとLINEで受け付ける場合、職員は同じ申請書を両方の窓口で使えます。どちらから申し込まれても、申請は受付箱に新しい順に並びます。「未割当」で担当が決まっていない申請を探したり、「自分の担当」で審査中の申請を確認したりできます。
  </p>
  <ProductFigure
    src="/article/swarrowform-inbox.png"
    width={1196}
    height={686}
    alt="手続き名、受付番号、受付経路、審査状況と担当が並ぶ職員向けの受付箱"
    caption="架空の申請データを使った受付箱の表示例。職員の権限や担当部署に応じて、閲覧・審査できる範囲を設定できます。"
  />
  <h2>承認した団体登録を、施設の予約にも利用</h2>
  <p>
    体育館などの利用に団体登録が必要な場合は、団体名や代表者の情報をSwarrowFormで受け付けます。公共施設予約システム「SwarrowReserve」と連携すると、登録の承認を受けた人が有効期間内に予約できるよう、複数の施設に共通の利用条件を設けられます。
  </p>
  <p>
    SwarrowFormは、Webフォーム単独でも利用できます。ホームページやLINE、チャットと連携する場合は、窓口ごとに公開する申請書の版を選べます。
  </p>
  <p>
    <a href={siteHref('https://swarrow.com/form')}
      >SwarrowFormの製品紹介を見る</a
    >
  </p>
</div>

<style>
  .pair {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: clamp(16px, 4vw, 40px);
    max-width: 660px;
    margin-inline: auto;
  }
  @media (max-width: 560px) {
    .pair {
      display: block;
      max-width: 300px;
    }
  }
</style>
