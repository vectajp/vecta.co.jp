<script lang="ts">
  import MapPinned from "@lucide/svelte/icons/map-pinned";
  import Megaphone from "@lucide/svelte/icons/megaphone";
  import ShieldCheck from "@lucide/svelte/icons/shield-check";
  import { shelterDemo } from "@vecta/site-content/news";
  import PublicServicePage from "$lib/swarrow/PublicServicePage.svelte";
</script>

{#snippet staff()}
  <p>
    職員が対象地区、件名、発表内容を入力し、連携先と文面を確認して承認します。契約中の媒体のうち、発表ごとに必要なものを選べます。
  </p>
  <p>
    <a href="/cms">SwarrowSite</a>はホームページを災害時表示に切り替えます。<a
      href="/chat"
      >SwarrowChat</a
    >はチャットを開いたときに、<a href="/call"
      >SwarrowCall</a
    >は新しい着信の冒頭で案内します。
  </p>
  <p>
    LINEには配信用の下書きを作成します。<a href="/line"
      >SwarrowPost</a
    >で配信先を確認し、必要な承認と配信予約を行います。訂正・解除も別のメッセージとして送れます。
  </p>
{/snippet}

{#snippet resident()}
  <p>
    災害時のホームページで、開設中の避難所ごとに受入状況と確認時刻、所在地を表示できます。地図を登録した施設は、地図サービスで位置を確認できます。
  </p>
  <p>
    職員が現地の状況を確認し、「受入可」「混雑」「満員」「受入停止」「未確認」を選んで更新します。確認から時間が経った情報には「要再確認」と表示します。定員や現在の人数は職員の管理画面だけに表示します。
  </p>
  <p>
    <a href={shelterDemo}
      >サンプル市の避難所表示を見る</a
    >（架空の6施設を使ったデモ）
  </p>
{/snippet}

<PublicServicePage
  id="alert"
  lead="災害情報の発表・訂正・解除と避難所の受入状況を管理します。ホームページ、LINE、チャット、電話での案内を一つの画面で準備できます。"
  photo={{src:"/alert/hall.jpg",alt:"",width:1600,height:700}}
  phone={{src:"/alert/shelters.png",alt:"サンプル市で開設した避難所の受入状況と地図リンクの表示例",width:824,height:1760}}
  features={[
    {icon:Megaphone,title:"発表先と文面を確認",body:"地区と発表内容を入力し、媒体ごとに反映先を確認します。発表後は同じ画面から訂正や解除を行えます。"},
    {icon:MapPinned,title:"避難所の受入状況を掲載",body:"職員が開設・閉鎖や混雑状況を更新します。掲載前に住民向けの表示をパソコンとスマートフォンの両方で確認できます。"},
    {icon:ShieldCheck,title:"非公開で切替訓練",body:"住民向けの表示を変えずに、災害時の表示への切り替えや通常表示への復旧を試せます。防災管理だけでも受信や発表の訓練ができます。"}
  ]}
  staff={{title:"発表内容を媒体ごとに反映",text:staff,image:{src:"/alert/dispatch.png",alt:"対象地区と発表内容を入力し、ホームページ、LINE下書き、チャット、電話を選んだ一斉発表画面",width:1274,height:760},caption:"防災訓練の案内を職員だけで確認する例"}}
  resident={{title:"避難所の混雑状況と確認時刻を掲載",text:resident,image:{src:"/alert/status.png",alt:"サンプル市の避難所ごとに、受入状況、確認時刻、地図へのリンクを表示した画面",width:1170,height:916},caption:"サンプル市の災害時ページ。実際の避難情報ではありません。"}}
  article="https://www.vecta.co.jp/article/swarrowalert-202701/"
/>
