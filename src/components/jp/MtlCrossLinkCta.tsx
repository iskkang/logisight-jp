/**
 * 運営会社(MTL JAPAN)への導線。記事・総合・HSコード・鉄道の各ページ下部に置く。
 *
 * なぜ帯を1か所にまとめるか:
 * 統計と記事は「相場はいくらか」「何が起きたか」までしか言わない。読んだ人が実際の
 * 見積・手配・書類作成に進む入口が無いと、そこで読むのをやめて終わる。これまでは
 * フッターの一行だけで、記事を読み終えた位置からは遠かった。
 *
 * 出し分けをしない理由:
 * ページごとに文面を変えると、同じ会社への導線だと読み手に伝わらない。文言・行き先・
 * 見た目はこのファイルだけに固定し、ページ側は置く場所だけを決める。
 *
 * 見た目の方針:
 * 本サイトは統計の注記と出典を並べる編集面なので、販促色は使わない。藍(#0b2d52)の
 * 罫線と文字だけで組み、ツールは「登録不要・無料」という事実だけを書く。数字や
 * 実績は書かない —— 書くと更新されないまま残り、翌年には嘘になる。
 *
 * 行き先は MTL JAPAN の公式サイト。相談は #contact、ツールは各ガイドページ。
 */

const CONTACT = "https://jpn.mtlship.com/#contact";
const INVOICE = "https://jpn.mtlship.com/guide/invoice-generator/";
const CBM = "https://jpn.mtlship.com/guide/cbm-calculator/";

/** 外部リンクの共通属性。別タブで開き、参照元は渡さない。 */
const EXT = { target: "_blank", rel: "noopener noreferrer" } as const;

function ToolLink({ href, title, note }: { href: string; title: string; note: string }) {
  return (
    <li>
      <a href={href} {...EXT} className="group block py-2.5 transition-colors hover:bg-[#f7f8f9]">
        <span className="text-[13px] font-bold text-[#0b2d52] underline decoration-[#b9c0c8] underline-offset-2 group-hover:decoration-[#0b2d52]">
          {title} <span aria-hidden="true">↗</span>
        </span>
        <span className="mt-0.5 block text-[11.5px] leading-[1.7] text-[#6b7683]">{note}</span>
      </a>
    </li>
  );
}

/**
 * @param className 置く場所ごとの余白だけを渡す。幅は親が決める(記事は760px、データは1120px)。
 */
export function MtlCrossLinkCta({ className = "" }: { className?: string }) {
  return (
    <section
      aria-label="実務のご相談・お見積り(MTL JAPAN)"
      className={`border-y border-[#d5d9de] py-5 ${className}`}
    >
      <div className="grid grid-cols-1 gap-6 min-[760px]:grid-cols-[1.05fr_1fr] min-[760px]:gap-8">
        {/* 相談・見積り — この帯の主目的。左に置き、行き先を1つに絞る。 */}
        <div>
          <p className="text-[11px] font-bold tracking-[0.08em] text-[#8a929c]">
            運営会社の実務窓口
          </p>
          <h2 className="mt-1 text-[15px] font-bold leading-snug text-[#0b2d52]">
            実務のご相談・お見積り(MTL JAPAN)
          </h2>
          <p className="mt-1.5 text-[12.5px] leading-[1.8] text-[#4a5462]">
            本サイトの内容をもとにした輸送のご相談は、運営会社の MTL JAPAN
            (株式会社脈日通運)が承ります。日本発の海上・航空輸送、中央アジア向けの LCL
            混載、中国経由の鉄道輸送について、条件を伺ったうえで手配とお見積りをご案内します。
          </p>
          <a
            href={CONTACT}
            {...EXT}
            className="mt-3 inline-block border border-[#0b2d52] px-4 py-2 text-[12.5px] font-bold text-[#0b2d52] transition-colors hover:bg-[#0b2d52] hover:text-white"
          >
            相談フォームへ <span aria-hidden="true">↗</span>
          </a>
        </div>

        {/* 無料ツール — 相談の前に自分で数字を出せる道具。登録不要という事実だけを書く。 */}
        <div className="min-[760px]:border-l min-[760px]:border-[#eef0f2] min-[760px]:pl-8">
          <p className="text-[11px] font-bold tracking-[0.08em] text-[#8a929c]">
            登録不要の無料ツール
          </p>
          <ul className="mt-1 divide-y divide-[#eef0f2]">
            <ToolLink
              href={INVOICE}
              title="インボイス・パッキングリスト作成"
              note="品目・数量・単価から、合計金額・総数量・総重量・CBM を自動計算。Excel と PDF で出力できます。"
            />
            <ToolLink
              href={CBM}
              title="容積重量・CBM 計算"
              note="箱のサイズから CBM・才数、航空便の課金重量、海上 LCL の運賃トンを計算します。"
            />
          </ul>
        </div>
      </div>
    </section>
  );
}
