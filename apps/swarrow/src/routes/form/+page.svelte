<script lang="ts">
  import Files from "@lucide/svelte/icons/files";
  import Inbox from "@lucide/svelte/icons/inbox";
  import UsersRound from "@lucide/svelte/icons/users-round";
  import PublicServicePage from "$lib/swarrow/PublicServicePage.svelte";
</script>

{#snippet staff()}
  <p>
    市民講座の申込をホームページとLINEの両方で受け付けても、職員は同じ受付箱で申請を確認できます。提出日時の新しい順に、手続き名と受付番号、受付経路、審査の状態、担当が並びます。
  </p>
  <p>
    新しい申請は「未割当」から、担当している案件は「自分の担当」から確認できます。職員の権限と担当部署に応じて、閲覧・審査できる申請を分けられます。
  </p>
{/snippet}

{#snippet resident()}
  <p>
    例えば「施設を利用したい」と<a href="/chat"
      >SwarrowChat</a
    >に相談すると、会議室や体育館などの申請候補が表示されます。申請中に分からない点があれば、チャットで質問してから入力に戻れます。
  </p>
  <p>
    「利用目的に何を書けばいい？」と迷ったときは、入力欄のヒントを開いて、説明や記入例を確認できます。
  </p>
  <p>
    団体登録を必要とする施設では、<a href="/reserve"
      >SwarrowReserve</a
    >と連携し、登録の承認を受けた人だけが有効期間内に予約できるように設定できます。
  </p>
{/snippet}

<PublicServicePage
  id="form"
  lead="住民はスマートフォンから申請でき、職員はホームページやLINEなど、窓口をまたいで届く申請を一つの受付箱で管理できます。"
  photo={{src:"/form/civic.jpg",alt:"",width:1600,height:900}}
  phone={{src:"/form/help.png",alt:"施設利用申込で利用目的の記入例を開いた画面",width:390,height:840}}
  features={[
    {icon:Files,title:"申請書を複数の窓口で利用",body:"Webフォームは単独で公開できます。契約中のホームページやLINE、チャットにも同じ申請書を設定し、公開する版を窓口ごとに選べます。"},
    {icon:Inbox,title:"受付から審査まで一覧で確認",body:"受付経路や審査状況で絞り込み、補正を待っている申請や、担当が決まっていない申請を見つけられます。"},
    {icon:UsersRound,title:"施設予約の利用資格と連携",body:"団体名や代表者の情報をフォームで受け付け、職員が承認した登録を複数施設の予約条件に使えます。"}
  ]}
  staff={{title:"申請の受付と担当を一つの画面で確認",text:staff,image:{src:"/form/inbox.png",alt:"受付経路、審査状況、担当、受付日時を一覧にした受付箱",width:1196,height:686},caption:"市民講座や団体登録の申請を受け付けたときの表示例"}}
  resident={{title:"質問しながら申請を進める",text:resident,image:{src:"/form/chat.png",alt:"チャットで手続きの候補を確認し、会議室の利用申込に戻れる画面",width:390,height:844},caption:"チャットでの手続き選択と、申請書の入力ヒント"}}
  article="https://www.vecta.co.jp/article/swarrowform-202612/"
/>
