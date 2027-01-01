<script lang="ts">
  import { siteHref } from '$lib/vecta/links'
</script>

<div class="article-body">
  <p>
    株式会社Vectaは、自治体向けの公共施設予約システム「SwarrowReserve」を開発しました。住民はスマートフォンで会議室や体育館の空き状況を確認し、そのまま利用を申し込めます。職員は予約台帳で申込を管理し、施設に応じて予約の確定方法や利用許可の条件を設定できます。
  </p>

  <h2>土曜の午後に2時間使える会議室を探す</h2>
  <p>
    予約カレンダーで部屋と利用時間を選ぶと、条件に合う空き枠の数が日付ごとに表示されます。希望の日を選ぶと、開始時刻ごとの料金の目安や、キャンセル待ちの枠も確認できます。
  </p>
  <p>
    例えば、30分単位で予約できる会議室を2時間使いたいときは、利用時間を「2時間」にして、開始時刻の「13:00」を選びます。13時から15時までをまとめて申し込めます。
  </p>
  <figure class="calendar">
    <a
      href="/article/swarrowreserve-calendar.png"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="予約カレンダーの画面を拡大して別タブで開く"
    >
      <picture>
        <source
          media="(max-width: 520px)"
          srcset="/article/swarrowreserve-calendar-mobile.png"
          width="812"
          height="1920"
        >
        <img
          src="/article/swarrowreserve-calendar.png"
          width="1152"
          height="1410"
          alt="中央交流センターの第1会議室で、1月16日土曜日の13時から15時までを選択。料金の目安は1,000円"
          loading="lazy"
        >
      </picture>
    </a>
    <figcaption>
      予約カレンダーの例。利用時間を変えて、空いている日や開始時刻を比較できます。
    </figcaption>
  </figure>

  <h2>チャットで空き時間を選び、そのまま申し込む</h2>
  <p>
    使いたい施設が決まっていない場合は、自治体ホームページのAI窓口「<a
      href={siteHref('https://swarrow.com/chat')}
      >SwarrowChat</a
    >」から探せます。職員が施設ごとに利用できる種目や定員、設備を登録し、空き枠の案内を有効にすると、会話の中で希望に合う施設と時間帯を案内できます。
  </p>
  <p>
    「卓球ができる施設はありますか？」に続けて「1月2日に6人で卓球ができる時間は？」と聞くと、予約台帳の空き枠が表示されます。「申込へ」を押すと、選んだコートと日時が申込画面に引き継がれます。
  </p>
  <div class="sequence">
    <figure>
      <img
        src="/article/swarrowreserve-chat.png"
        width="390"
        height="844"
        alt="サンプル市のチャットが、6人で卓球のできる多目的コートと3つの空き時間を案内している画面"
        loading="lazy"
      >
      <figcaption>1．チャットで希望に合う時間を選択</figcaption>
    </figure>
    <figure>
      <img
        src="/article/swarrowreserve-application.png"
        width="390"
        height="844"
        alt="市民体育館の多目的コートで13時から15時までの空きを再確認し、本人確認に進む画面"
        loading="lazy"
      >
      <figcaption>2．日時と料金を確認し、申込手続きへ</figcaption>
    </figure>
  </div>
  <p>
    空き枠を選んだ時点では、まだ仮予約は入りません。申込画面で空き状況を改めて確認し、本人確認、利用内容の入力へと進みます。
  </p>

  <h2>ホームページとLINEで同じ予約枠を案内</h2>
  <p>
    SwarrowReserveは、施設ごとの予約ページを単独で公開できます。ホームページとLINEの両方で受け付ける場合は、一つの予約手続きに両方の公開先を設定し、同じ台帳の空き枠を案内できます。
  </p>
  <p>
    <strong
      >自治体ホームページ用CMS「<a href="/article/swarrowsite-202610/"
        >SwarrowSite</a
      >」</strong
    >では、施設紹介の記事から予約ページへ案内できます。施設記事との情報共有を設定すると、「中央地区で駐車場のある体育館」といった質問にも、記事に掲載している地域や共用設備の情報と、予約台帳の空き状況を組み合わせて答えられます。
  </p>
  <p>
    <strong
      >LINE運用システム「<a href="/article/swarrowpost-202611/"
        >SwarrowPost</a
      >」</strong
    >では、自治体のLINE公式アカウントのリッチメニューから予約ページを開けます。トークで空き枠を案内する場合、一般の先着予約では、会話で伝えた利用種目や人数も申込画面に引き継げます。
  </p>

  <h2>職員が審査する申込と、その場で確定する予約</h2>
  <p>
    先着順で受け付ける一般施設では、申込時に予約を確定する運用を選べます。無料の会議室なら、条件がそろえばその場で利用許可証を発行できます。有料施設では、納付を確認した後に職員が許可証を発行します。
  </p>
  <p>
    使用料の減免を希望する場合や、学校施設の開放、抽選、キャンセル待ちを伴う場合は、職員が内容を確認します。同じ建物の中でも、会議室とホールで利用時間や料金が異なる場合は、<a
      href="/article/swarrowreserve-rooms-202612/"
      >部屋ごとに予約条件を設定</a
    >できます。
  </p>

  <h2>予約時間に合わせて解錠するスマートロック連携を検証中</h2>
  <p>
    施設の利用前に窓口へ鍵を取りに行く負担を減らすため、予約台帳とスマートロックの連携を検証しています。例えばLINEで予約した場合、利用者は当日、予約時と同じアカウントで入口のQRコードを読み取り、扉を確認して「入口を開ける」を押す流れです。
  </p>
  <p>
    QRコードを読み取るだけでは扉は開きません。解錠をリクエストした時点で、予約者のアカウントと利用許可、対象の扉、利用時間、予約が取り消されていないことを確認する設計です。
  </p>
  <figure class="access">
    <picture>
      <source
        media="(max-width: 640px)"
        srcset="/article/swarrowreserve-access-mobile.png"
        width="704"
        height="456"
      >
      <img
        src="/article/swarrowreserve-access.png"
        width="1616"
        height="318"
        alt="体育室の東側を10時から11時に予約した場合、利用中のみ入館可。開始前、取消後、終了時と終了後は不可"
        loading="lazy"
      >
    </picture>
    <figcaption>
      職員向けの入館条件の確認画面。模擬予約での判定例です。
    </figcaption>
  </figure>
  <p>
    職員は、予約する区画と解錠を許可する扉を紐付け、実際に鍵を動かさずに入館条件を確認できます。例えば体育室の東側だけを予約した人が、西側の入口も開けられる設定になっていないかを、運用前に点検できます。
  </p>
  <p>
    関連情報　<a href={siteHref('https://swarrow.com/reserve')}
      >SwarrowReserveの製品紹介</a
    >
  </p>
</div>

<style>
  figure {
    margin: 1.75rem auto;
  }

  img {
    display: block;
    box-sizing: border-box;
    width: 100%;
    height: auto;
    border: 1px solid var(--color-line);
    border-radius: 14px;
  }

  figcaption {
    margin-top: 0.75rem;
    color: var(--color-sumi);
    font-size: 0.9rem;
    text-align: center;
    line-height: 1.7;
  }

  .calendar {
    max-width: 642px;
  }

  .calendar a {
    display: block;
    cursor: zoom-in;
  }

  .calendar img {
    padding: clamp(10px, 3vw, 32px);
    background: white;
  }

  .sequence {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.5rem;
    max-width: 716px;
    margin: 1.75rem auto;
  }

  .sequence figure {
    margin: 0;
  }

  .access img {
    padding: 14px;
    background: #f6f9fd;
  }

  @media (max-width: 640px) {
    .sequence {
      grid-template-columns: 1fr;
      max-width: 346px;
    }
  }
</style>
