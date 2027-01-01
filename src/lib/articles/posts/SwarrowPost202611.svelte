<script lang="ts">
  import { siteHref } from '$lib/vecta/links'
  import ProductFigure from '../ProductFigure.svelte'
</script>

<div class="article-body">
  <p>
    株式会社Vectaは、自治体のLINE公式アカウントでのお知らせの作成や配信確認、リッチメニューの編集を行える「SwarrowPost」を開発しました。
  </p>
  <h2>公開した記事をもとにLINEの下書きを作成</h2>
  <p>
    例えば、年末年始のごみ収集日を知らせるとき、ホームページには地区ごとの詳しい日程を掲載し、LINEでは変更点を短く伝えて、該当ページに案内する方法があります。
  </p>
  <p>
    SwarrowPostはLINE単独で利用できます。自治体ホームページ用CMS「<a
      href="/article/swarrowsite-202610/"
      >SwarrowSite</a
    >」と連携すると、公開済みの記事を取り込んで配信の下書きを作成できます。記事を取り込んだ時点では、住民にメッセージは送信されません。
  </p>
  <h2>受け取る人の画面を見ながら配信を準備</h2>
  <p>
    職員はプレビューで本文の改行やボタンの表示を確認し、試験配信でリンク先を確かめられます。試験配信の承認や配信日時の予約にも対応しました。
  </p>
  <ProductFigure
    src="/article/swarrowpost-202611.jpg"
    width={1248}
    height={720}
    alt="年末年始のごみ収集日を知らせるLINEの配信下書き。編集欄の隣に本文と日程確認用のボタンが表示されている"
    caption="配信下書きと、ボタンを含むメッセージのプレビュー"
  />
  <h2>後から探す情報はリッチメニューに</h2>
  <p>
    トーク画面の下部に表示するリッチメニューも編集できます。例えば「ごみ収集日」のボタンに日程表を設定しておけば、住民は過去のメッセージを探さずに予定を確認できます。
  </p>
  <ProductFigure
    src="/article/swarrowpost-menu.jpg"
    width={1248}
    height={850}
    alt="リッチメニューを6つに分け、選んだ領域ごとに表示名と動作を設定する編集画面"
    caption="画像上でタップする範囲を選び、リンク先や送信するメッセージを設定します。"
  />
  <h2>施設を利用したい住民を予約画面へ</h2>
  <p>
    その後に開発した公共施設予約システム「<a
      href="/article/swarrowreserve-202612/"
      >SwarrowReserve</a
    >」との連携では、リッチメニューの「施設予約」から空き状況を確認できます。施設名が分からない場合は、トークで「土曜日に卓球ができる場所」と伝えて、条件に合う空き枠を探すこともできます。
  </p>
  <p>
    関連情報　<a href={siteHref('https://swarrow.com/line')}
      >SwarrowPostの製品紹介</a
    >
  </p>
</div>
