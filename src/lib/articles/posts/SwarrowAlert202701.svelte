<script lang="ts">
  import { shelterDemo } from '@vecta/site-content/news'
  import { siteHref } from '$lib/vecta/links'
  import ProductFigure from '../ProductFigure.svelte'
</script>

<div class="article-body">
  <p>
    株式会社Vectaは、自治体向け防災情報管理システム「SwarrowAlert」を開発しました。職員は災害情報の発表から訂正、解除までを一つの画面で管理し、住民には避難所ごとの受入状況と確認時刻を案内できます。
  </p>
  <h2>避難所の開設を、どの窓口でどう伝えるか</h2>
  <p>
    例えば、防災訓練で避難所の開設を知らせる場面を想定します。職員は対象地区、件名、発表内容を入力し、契約中の連携先から今回使う媒体を選びます。訓練では、住民に向けて発表せずに操作を確認できます。
  </p>
  <ProductFigure
    src="/article/swarrowalert-dispatch.png"
    width={1274}
    height={760}
    alt="対象地区や発表内容と、ホームページ、チャット、電話、LINEへの連携を確認する職員向け画面"
    caption="架空の訓練データを使った発表画面。発表ごとに連携先を選べます。"
  />
  <p>
    実際の発表時には、職員が内容を確認して承認すると、選んだ媒体に案内が反映されます。SwarrowSiteではホームページを災害時の表示に切り替え、SwarrowChatではチャットを開いたときに、SwarrowCallでは新しい着信の冒頭でお知らせします。
  </p>
  <h2>LINEは下書きを確認してから配信</h2>
  <p>
    LINEを選ぶと、SwarrowPostに配信用の下書きが作成されます。発表の承認だけでメッセージが住民に届くことはありません。職員が配信先と文面を確認し、必要な承認を経て配信を予約します。発表内容を訂正・解除するときも、新しい下書きから続報を送れます。
  </p>
  <h2>避難所の受入状況に、確認した時刻を添えて</h2>
  <p>
    避難所の担当者が現地の状況を確認し、「受入可」「混雑」「満員」「受入停止」「未確認」から選んで更新します。定員や現在の人数は職員が管理画面で確認し、住民向けのホームページには受入状況と確認時刻を掲載します。確認から時間が経った情報には「要再確認」と表示します。
  </p>
  <ProductFigure
    src="/article/swarrowalert-status.png"
    width={1170}
    height={916}
    alt="サンプル市の避難所ごとの受入状況、確認時刻、住所と地図へのリンク"
    caption="サンプル市の避難所一覧。掲載している施設や受入状況は架空のものです。"
  />
  <p>
    <a href={shelterDemo}>架空の6施設を使ったサンプル市の避難所表示を見る</a>
  </p>
  <p>
    <a href={siteHref('https://swarrow.com/alert')}
      >SwarrowAlertの製品紹介を見る</a
    >
  </p>
</div>
