import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Anchor,
  ArrowRight,
  Boxes,
  FileCheck2,
  Languages,
  Mail,
  MapPin,
  Ship,
  TrainFront,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { z } from "zod";

import { JpPage } from "@/components/jp/JpPage";
import { seoHead } from "@/lib/seo";

// 日本窓口 MTL JAPAN の会社案内。媒体の会社概要(/about)とは別ページにする ——
// 媒体の編集と運営会社の営業を分けて見せるため。
//
// 読み手は日本と取引する海外のフォワーダー・荷主。社内チームが日本語・英語・中国語・韓国語で
// 対応することがこの会社の強みなので、同じ内容を 4 言語で出す。言語は URL の ?lang= だけで
// 決める(画面状態は URL クエリのみ)。既定値は置かない —— 置くとルーターが 307 を出す。
//
// 文言は会社案内資料(MTL_JAPAN 会社案内 JP/EN, 2026-11)に合わせる。
// 航空は協力会社経由、DDP/DAP は日本側の手配範囲 —— 資料の慎重な言い方を崩さない。
const LANGS = ["ja", "en", "zh", "ko"] as const;
type Lang = (typeof LANGS)[number];
const LANG_LABEL: Record<Lang, string> = { ja: "日本語", en: "English", zh: "中文", ko: "한국어" };

type Service = { no: string; icon: LucideIcon; title: string; desc: string; items: string[] };

type Copy = {
  title: string;
  heroTag: string;
  heroSub: string;
  heroLead: string;
  heroCta: string;
  heroMail: string;
  photoAlt: string;
  facts: { label: string; value: string }[];
  servicesTitle: string;
  services: Service[];
  scopeNote: string;
  lanesTitle: string;
  lanesLead: string;
  hub: string;
  mainLabel: string;
  main: string[];
  oceanLabel: string;
  ocean: string[];
  diagramNote: string;
  flowTitle: string;
  flow: { h: string; p: string }[];
  partnerTitle: string;
  quote: string;
  quoteSub: string;
  record: string;
  steps: { h: string; p: string }[];
  infoTitle: string;
  info: { name: string; address: string; tel: string; fax: string; email: string };
  ctaTitle: string;
  ctaText: string;
  ctaLink: string;
};

const INFO_NAME = "MTL JAPAN CO., LTD.(株式会社脈日通運)";
const EMAIL = "sales_japan@mtlship.com";

const COPY: Record<Lang, Copy> = {
  ja: {
    title: "MTL JAPAN 会社案内",
    heroTag: "INTERNATIONAL FREIGHT FORWARDER · TOKYO",
    heroSub: "日本の輸出入と中央アジア向け複合輸送",
    heroLead:
      "東京・九段下を拠点とする国際貨物フォワーダーです。荷主・フォワーダーの皆様に、日本での通関・配送から日本発の輸送まで、貨物に応じた手配をご案内します。",
    heroCta: "輸送のご相談",
    heroMail: "メールで問い合わせ",
    photoAlt: "中央アジアを走るコンテナ列車(イメージ)",
    facts: [
      { label: "所在地", value: "東京・九段下" },
      { label: "業務経験", value: "約10年" },
      { label: "対応言語", value: "日本語・英語・中国語・韓国語" },
      { label: "主な仕向地", value: "中国・中央アジア・ロシア" },
    ],
    servicesTitle: "サービス領域",
    services: [
      {
        no: "01",
        icon: Truck,
        title: "日本向け貨物",
        desc: "到着前に貨物情報・必要書類・納品条件を確認し、日本での手配範囲を明確にします。",
        items: ["輸入通関の手配", "日本全国への配送", "DDP・DAP案件の日本側手配"],
      },
      {
        no: "02",
        icon: Ship,
        title: "日本発の国際輸送",
        desc: "中国・中央アジア・ロシアを主な仕向地とし、東南アジア・韓国・台湾向け海上輸送にも対応します。",
        items: [
          "輸出通関",
          "FCL・LCL",
          "プロジェクト貨物・バルク貨物",
          "荷主所有コンテナ(SOC)の国内購入",
        ],
      },
      {
        no: "03",
        icon: TrainFront,
        title: "中央アジア向け複合輸送",
        desc: "海上輸送と鉄道を組み合わせたルートを、貨物と日程に合わせてご提案します。",
        items: ["海上+鉄道の経路比較", "SOCコンテナの手配", "航空は協力会社経由で手配"],
      },
    ],
    scopeNote: "輸送可否・経路・条件は、貨物と仕向地に応じて個別に確認します。",
    lanesTitle: "主要航路",
    lanesLead:
      "日本発の中国・中央アジア・ロシア向けが中心です。海上運賃はアジア各地向けにも対応します。",
    hub: "日本",
    mainLabel: "主な仕向地",
    main: ["中国", "中央アジア", "ロシア"],
    oceanLabel: "海上輸送",
    ocean: ["東南アジア", "韓国", "台湾"],
    diagramNote: "概念図(実際の航路ではありません)",
    flowTitle: "中央アジア向け 海上+鉄道",
    flow: [
      { h: "日本の港", p: "海上輸送" },
      { h: "積替え港", p: "中国・ロシア" },
      { h: "鉄道輸送", p: "内陸輸送" },
      { h: "仕向地", p: "中央アジア・ロシア" },
    ],
    partnerTitle: "フォワーダーとの連携",
    quote: "ニュートラルな日本側パートナー。",
    quoteSub: "日本側の業務を担当し、パートナーのお客様に直接営業することはありません。",
    record: "米国・韓国・中南米・中国のフォワーダーの日本側パートナーを務めています。",
    steps: [
      {
        h: "出港前に日本側を確認",
        p: "品目・荷姿・納品条件をいただければ、日本での通関・配送に必要な情報を先に整理します。",
      },
      {
        h: "現地費用を明確に",
        p: "日本側の費用と手配範囲を見積書に示し、追加確認が必要な項目を区別します。",
      },
      {
        h: "東京のチームが直接対応",
        p: "日本語・英語・中国語・韓国語で、東京の担当者が直接やりとりします。",
      },
    ],
    infoTitle: "会社情報",
    info: { name: "商号", address: "所在地", tel: "電話", fax: "FAX", email: "メール" },
    ctaTitle: "日本向け・日本発の貨物のご相談",
    ctaText: "輸送区間・貨物の内容・ご希望日程をお知らせください。",
    ctaLink: "輸送のご相談",
  },
  en: {
    title: "MTL JAPAN — Company profile",
    heroTag: "INTERNATIONAL FREIGHT FORWARDER · TOKYO",
    heroSub: "Japan import & export, and multimodal transport to Central Asia",
    heroLead:
      "A freight forwarder based in Kudanshita, Tokyo. For shippers and forwarders, we arrange what your cargo needs in Japan, from customs clearance and delivery to international shipping out of Japan.",
    heroCta: "Request a quote",
    heroMail: "Email us",
    photoAlt: "Container train crossing Central Asia (illustrative)",
    facts: [
      { label: "Location", value: "Kudanshita, Tokyo" },
      { label: "Experience", value: "About 10 years" },
      { label: "Languages", value: "Japanese · English · Chinese · Korean" },
      { label: "Key destinations", value: "China · Central Asia · Russia" },
    ],
    servicesTitle: "What we do",
    services: [
      {
        no: "01",
        icon: Truck,
        title: "Cargo to Japan",
        desc: "Before arrival, we check cargo details, documents and delivery terms to define what we handle in Japan.",
        items: [
          "Import customs clearance",
          "Delivery across Japan",
          "Japan-side handling for DDP and DAP",
        ],
      },
      {
        no: "02",
        icon: Ship,
        title: "Shipping from Japan",
        desc: "Mainly to China, Central Asia and Russia, with ocean freight to Southeast Asia, Korea and Taiwan.",
        items: [
          "Export customs clearance",
          "FCL and LCL",
          "Project and bulk cargo",
          "Shipper-owned container (SOC) purchase in Japan",
        ],
      },
      {
        no: "03",
        icon: TrainFront,
        title: "Multimodal to Central Asia",
        desc: "We propose sea–rail routes that fit your cargo and schedule.",
        items: [
          "Sea + rail route comparison",
          "SOC container sourcing",
          "Air freight via partner carriers",
        ],
      },
    ],
    scopeNote: "Feasibility, routing and terms are confirmed for each cargo and destination.",
    lanesTitle: "Main lanes",
    lanesLead:
      "Mainly from Japan to China, Central Asia and Russia, with ocean rates to other parts of Asia.",
    hub: "JAPAN",
    mainLabel: "Key destinations",
    main: ["China", "Central Asia", "Russia"],
    oceanLabel: "Ocean freight",
    ocean: ["Southeast Asia", "Korea", "Taiwan"],
    diagramNote: "Schematic, not actual routing",
    flowTitle: "Sea + rail to Central Asia",
    flow: [
      { h: "Japanese port", p: "Ocean freight" },
      { h: "Transit port", p: "China or Russia" },
      { h: "Rail", p: "Inland transport" },
      { h: "Destination", p: "Central Asia & Russia" },
    ],
    partnerTitle: "Working with forwarders",
    quote: "A neutral Japan-side partner.",
    quoteSub: "We handle the Japan side and never approach our partners' customers directly.",
    record: "Japan-side partner for forwarders from the US, Korea, Latin America and China.",
    steps: [
      {
        h: "Japan side checked before departure",
        p: "Share item, packing and delivery terms, and we line up what customs and delivery in Japan will need.",
      },
      {
        h: "Clear local costs",
        p: "Japan-side charges and scope are itemized in the quote, with open items flagged separately.",
      },
      {
        h: "Direct line to our Tokyo team",
        p: "Our Tokyo staff work with you directly in Japanese, English, Chinese and Korean.",
      },
    ],
    infoTitle: "Company information",
    info: { name: "Company", address: "Address", tel: "Phone", fax: "Fax", email: "Email" },
    ctaTitle: "Cargo to or from Japan?",
    ctaText: "Tell us the route, cargo details and preferred schedule.",
    ctaLink: "Contact form",
  },
  zh: {
    title: "MTL JAPAN 公司介绍",
    heroTag: "INTERNATIONAL FREIGHT FORWARDER · TOKYO",
    heroSub: "日本进出口与中亚多式联运",
    heroLead:
      "我们是总部位于东京九段下的国际货运代理。为货主和货代同行提供从日本清关、派送到日本出口运输的全程安排。",
    heroCta: "咨询运输",
    heroMail: "发送邮件",
    photoAlt: "穿越中亚的集装箱班列(示意图)",
    facts: [
      { label: "所在地", value: "东京・九段下" },
      { label: "业务经验", value: "约10年" },
      { label: "沟通语言", value: "日语・英语・中文・韩语" },
      { label: "主要目的地", value: "中国・中亚・俄罗斯" },
    ],
    servicesTitle: "服务范围",
    services: [
      {
        no: "01",
        icon: Truck,
        title: "进口至日本的货物",
        desc: "货物到港前确认货物信息、所需单证和交货条件，明确日本端的操作范围。",
        items: ["安排进口清关", "日本全国派送", "DDP・DAP 的日本端操作"],
      },
      {
        no: "02",
        icon: Ship,
        title: "日本出口国际运输",
        desc: "以中国、中亚、俄罗斯为主要目的地，同时承接东南亚、韩国、台湾方向海运。",
        items: ["出口清关", "整箱・拼箱", "项目货・散货", "在日本采购货主自有箱(SOC)"],
      },
      {
        no: "03",
        icon: TrainFront,
        title: "中亚多式联运",
        desc: "根据货物和时间要求，提供海运与铁路相结合的路线方案。",
        items: ["海运+铁路路线比较", "SOC 集装箱安排", "空运通过合作承运人安排"],
      },
    ],
    scopeNote: "能否承运、路线和条件，将根据货物和目的地逐票确认。",
    lanesTitle: "主要航线",
    lanesLead: "以日本出口至中国、中亚、俄罗斯为主，海运也覆盖亚洲其他地区。",
    hub: "日本",
    mainLabel: "主要目的地",
    main: ["中国", "中亚", "俄罗斯"],
    oceanLabel: "海运",
    ocean: ["东南亚", "韩国", "台湾"],
    diagramNote: "示意图(非实际航线)",
    flowTitle: "中亚方向 海运+铁路",
    flow: [
      { h: "日本港口", p: "海运" },
      { h: "中转港", p: "中国・俄罗斯" },
      { h: "铁路运输", p: "内陆段" },
      { h: "目的地", p: "中亚・俄罗斯" },
    ],
    partnerTitle: "与货代同行合作",
    quote: "中立的日本端合作伙伴。",
    quoteSub: "我们只负责日本端操作，不会直接联系合作伙伴的客户。",
    record: "目前担任美国、韩国、拉美和中国货代的日本端合作伙伴。",
    steps: [
      {
        h: "出发前先确认日本端",
        p: "提供品名、包装和交货条件，我们会提前整理日本清关和派送所需信息。",
      },
      { h: "日本当地费用透明", p: "报价中列明日本端费用和操作范围，需要另行确认的项目单独标注。" },
      { h: "东京团队直接对接", p: "东京同事可直接用日语、英语、中文、韩语沟通。" },
    ],
    infoTitle: "公司信息",
    info: { name: "公司名称", address: "地址", tel: "电话", fax: "传真", email: "邮箱" },
    ctaTitle: "有进出口日本的货物吗？",
    ctaText: "请告知运输区间、货物情况和希望的时间。",
    ctaLink: "咨询表单",
  },
  ko: {
    title: "MTL JAPAN 회사 소개",
    heroTag: "INTERNATIONAL FREIGHT FORWARDER · TOKYO",
    heroSub: "일본 수출입과 중앙아시아 복합운송",
    heroLead:
      "도쿄 구단시타에 있는 국제 화물 포워더입니다. 화주와 포워더를 위해 일본 내 통관·배송부터 일본발 국제운송까지 화물에 맞게 수배해 드립니다.",
    heroCta: "운송 문의",
    heroMail: "메일 보내기",
    photoAlt: "중앙아시아를 달리는 컨테이너 열차(이미지)",
    facts: [
      { label: "소재지", value: "도쿄・구단시타" },
      { label: "업무 경력", value: "약 10년" },
      { label: "대응 언어", value: "일본어・영어・중국어・한국어" },
      { label: "주요 목적지", value: "중국・중앙아시아・러시아" },
    ],
    servicesTitle: "서비스 영역",
    services: [
      {
        no: "01",
        icon: Truck,
        title: "일본행 화물",
        desc: "도착 전에 화물 정보·필요 서류·납품 조건을 확인해 일본 측 수배 범위를 분명히 합니다.",
        items: ["수입 통관 수배", "일본 전국 배송", "DDP·DAP 건의 일본 측 수배"],
      },
      {
        no: "02",
        icon: Ship,
        title: "일본발 국제운송",
        desc: "중국·중앙아시아·러시아가 주력이며, 동남아·한국·대만행 해상운송도 합니다.",
        items: [
          "수출 통관",
          "FCL·LCL",
          "프로젝트·벌크 화물",
          "화주 소유 컨테이너(SOC) 일본 내 구매",
        ],
      },
      {
        no: "03",
        icon: TrainFront,
        title: "중앙아시아 복합운송",
        desc: "해상과 철도를 묶은 경로를 화물과 일정에 맞춰 제안합니다.",
        items: ["해상+철도 경로 비교", "SOC 컨테이너 수배", "항공은 협력사를 통해 수배"],
      },
    ],
    scopeNote: "운송 가능 여부·경로·조건은 화물과 목적지에 따라 건별로 확인합니다.",
    lanesTitle: "주력 노선",
    lanesLead: "일본발 중국·중앙아시아·러시아가 중심이고, 해상운임은 아시아 각지로도 냅니다.",
    hub: "일본",
    mainLabel: "주요 목적지",
    main: ["중국", "중앙아시아", "러시아"],
    oceanLabel: "해상운송",
    ocean: ["동남아", "한국", "대만"],
    diagramNote: "개념도(실제 항로가 아닙니다)",
    flowTitle: "중앙아시아행 해상+철도",
    flow: [
      { h: "일본 항구", p: "해상운송" },
      { h: "환적항", p: "중국·러시아" },
      { h: "철도운송", p: "내륙 구간" },
      { h: "목적지", p: "중앙아시아·러시아" },
    ],
    partnerTitle: "포워더와 함께 일하는 방식",
    quote: "중립(Neutral) 일본 측 파트너.",
    quoteSub: "일본 측 업무만 맡고, 파트너의 고객에게 직접 영업하지 않습니다.",
    record: "미국·한국·중남미·중국 포워더의 일본 측 파트너를 맡고 있습니다.",
    steps: [
      {
        h: "출항 전에 일본 측 확인",
        p: "품목·포장·납품 조건을 보내 주시면 일본 통관·배송에 필요한 정보를 먼저 정리합니다.",
      },
      {
        h: "현지 비용은 투명하게",
        p: "일본 측 비용과 수배 범위를 견적서에 적고, 추가 확인이 필요한 항목은 따로 표시합니다.",
      },
      { h: "도쿄 팀이 직접 대응", p: "일본어·영어·중국어·한국어로 도쿄 담당자가 직접 소통합니다." },
    ],
    infoTitle: "회사 정보",
    info: { name: "상호", address: "주소", tel: "전화", fax: "팩스", email: "이메일" },
    ctaTitle: "일본행·일본발 화물이 있으신가요?",
    ctaText: "운송 구간, 화물 내용, 희망 일정을 알려 주세요.",
    ctaLink: "문의하기",
  },
};

const ADDRESS: Record<Lang, string> = {
  ja: "〒102-0073 東京都千代田区九段北1-4-4 九段下ASNビル7F",
  en: "7F Kudanshita ASN Bldg., 1-4-4 Kudankita, Chiyoda-ku, Tokyo 102-0073, Japan",
  zh: "〒102-0073 东京都千代田区九段北1-4-4 九段下ASN大厦7楼",
  ko: "〒102-0073 도쿄도 지요다구 구단키타 1-4-4 구단시타 ASN빌딩 7층",
};
const TEL: Record<Lang, string> = {
  ja: "03-6284-4506",
  en: "+81-3-6284-4506",
  zh: "+81-3-6284-4506",
  ko: "+81-3-6284-4506",
};
const FAX: Record<Lang, string> = {
  ja: "03-6284-4507",
  en: "+81-3-6284-4507",
  zh: "+81-3-6284-4507",
  ko: "+81-3-6284-4507",
};

const FACT_ICONS: LucideIcon[] = [MapPin, FileCheck2, Languages, Boxes];
const NAVY = "#0b2d52";
const GOLD = "#c9a04e";

export const Route = createFileRoute("/company")({
  validateSearch: z.object({ lang: z.enum(LANGS).optional().catch(undefined) }),
  head: () =>
    seoHead({
      title: "MTL JAPAN 会社案内 — Logisight",
      description:
        "東京・九段下のフォワーダー MTL JAPAN の会社案内。日本向け貨物の現地手配、日本発 中国・中央アジア・ロシア向け輸送、海上+鉄道の複合輸送を日本語・英語・中国語・韓国語で対応します。",
      path: "/company",
    }),
  component: CompanyPage,
});

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-5">
      <p className="text-[11px] font-bold tracking-[0.14em]" style={{ color: GOLD }}>
        {eyebrow}
      </p>
      <h2 className="mt-1 text-[21px] font-bold tracking-[-0.01em] text-[#0b2d52]">{title}</h2>
    </div>
  );
}

/** 日本を中心にした仕向地の概念図。実航路ではないことを図の下に明記する。 */
function LaneDiagram({ c }: { c: Copy }) {
  const hub = { x: 92, y: 172 };
  const pillX = 250;
  const mainY = [40, 84, 128];
  const oceanY = [214, 258, 302];
  return (
    <figure className="border border-[#e1e5ea] bg-[#f7f9fb] p-4">
      <svg viewBox="0 0 440 345" className="h-auto w-full" role="img" aria-label={c.lanesTitle}>
        {mainY.map((y) => (
          <line
            key={`m${y}`}
            x1={hub.x}
            y1={hub.y}
            x2={pillX}
            y2={y + 16}
            stroke={NAVY}
            strokeWidth={1.8}
          />
        ))}
        {oceanY.map((y) => (
          <line
            key={`o${y}`}
            x1={hub.x}
            y1={hub.y}
            x2={pillX}
            y2={y + 16}
            stroke="#2e5aac"
            strokeWidth={1.6}
            strokeDasharray="5 4"
          />
        ))}
        <circle cx={hub.x} cy={hub.y} r={50} fill={NAVY} stroke="#fff" strokeWidth={4} />
        <text
          x={hub.x}
          y={hub.y + 7}
          textAnchor="middle"
          fill="#fff"
          fontSize={c.hub.length > 3 ? 17 : 22}
          fontWeight={700}
        >
          {c.hub}
        </text>
        <text x={pillX} y={26} fontSize={11.5} fontWeight={700} fill={NAVY}>
          {c.mainLabel}
        </text>
        {c.main.map((t, i) => (
          <g key={t}>
            <rect x={pillX} y={mainY[i]} width={170} height={32} rx={16} fill={NAVY} />
            <text
              x={pillX + 85}
              y={mainY[i] + 21}
              textAnchor="middle"
              fill="#fff"
              fontSize={13}
              fontWeight={700}
            >
              {t}
            </text>
          </g>
        ))}
        <text x={pillX} y={oceanY[0] - 12} fontSize={11.5} fontWeight={700} fill="#2e5aac">
          {c.oceanLabel}
        </text>
        {c.ocean.map((t, i) => (
          <g key={t}>
            <rect
              x={pillX}
              y={oceanY[i]}
              width={170}
              height={32}
              rx={16}
              fill="#fff"
              stroke="#2e5aac"
              strokeWidth={1.3}
            />
            <text
              x={pillX + 85}
              y={oceanY[i] + 21}
              textAnchor="middle"
              fill="#2e5aac"
              fontSize={13}
              fontWeight={700}
            >
              {t}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="mt-2 text-[11.5px] text-[#6b7683]">{c.diagramNote}</figcaption>
    </figure>
  );
}

function CompanyPage() {
  const { lang: q } = Route.useSearch();
  const lang: Lang = q ?? "ja";
  const c = COPY[lang];
  const flowIcons: LucideIcon[] = [Ship, Anchor, TrainFront, MapPin];

  return (
    <JpPage
      crumbs={[{ label: "ホーム", to: "/" }, { label: "MTL JAPAN 会社案内" }]}
      title={c.title}
    >
      <div lang={lang} className="pb-6">
        <nav aria-label="Language" className="mt-5 flex flex-wrap gap-1.5">
          {LANGS.map((l) => (
            <Link
              key={l}
              to="/company"
              search={l === "ja" ? {} : { lang: l }}
              aria-current={l === lang ? "page" : undefined}
              className={
                l === lang
                  ? "border border-[#0b2d52] bg-[#0b2d52] px-3 py-1 text-[12.5px] font-medium text-white"
                  : "border border-[#ccd2d9] bg-white px-3 py-1 text-[12.5px] text-[#2c333b] hover:border-[#0b2d52]"
              }
            >
              {LANG_LABEL[l]}
            </Link>
          ))}
        </nav>

        {/* Hero */}
        <section className="mt-5 grid overflow-hidden bg-[#0b2d52] text-white md:grid-cols-[1.05fr_1fr]">
          <div className="flex flex-col justify-center px-6 py-8 md:px-9 md:py-10">
            <p className="text-[11px] font-bold tracking-[0.16em]" style={{ color: GOLD }}>
              {c.heroTag}
            </p>
            <p className="mt-3 text-[30px] font-bold leading-tight tracking-[-0.01em] md:text-[34px]">
              MTL JAPAN
            </p>
            <p className="mt-1 text-[16px] font-semibold text-[#dfe6ef] md:text-[17px]">
              {c.heroSub}
            </p>
            <p className="mt-4 text-[14px] leading-[1.85] text-[#c9d3e0]">{c.heroLead}</p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <Link
                to="/contact"
                search={{ from: "company" }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-[13.5px] font-bold text-[#0b2d52] hover:opacity-90"
                style={{ background: GOLD }}
              >
                {c.heroCta}
                <ArrowRight size={15} aria-hidden />
              </Link>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-1.5 border border-white/40 px-4 py-2.5 text-[13.5px] font-medium text-white hover:bg-white/10"
              >
                <Mail size={15} aria-hidden />
                {c.heroMail}
              </a>
            </div>
          </div>
          <div className="relative min-h-[220px]">
            <img
              src="/company/rail-central-asia.jpg"
              alt={c.photoAlt}
              width={680}
              height={395}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0b2d52] via-[#0b2d52]/10 to-transparent md:via-transparent" />
          </div>
        </section>

        {/* Key facts */}
        <dl className="grid grid-cols-2 border-x border-b border-[#e1e5ea] md:grid-cols-4">
          {c.facts.map((f, i) => {
            const Icon = FACT_ICONS[i];
            return (
              <div
                key={f.label}
                className="flex gap-3 border-t border-[#e1e5ea] px-4 py-4 md:border-l md:first:border-l-0"
              >
                <Icon size={20} className="mt-0.5 shrink-0 text-[#0b2d52]" aria-hidden />
                <div>
                  <dt className="text-[11.5px] text-[#6b7683]">{f.label}</dt>
                  <dd className="mt-0.5 text-[14px] font-bold leading-snug text-[#1a1f26]">
                    {f.value}
                  </dd>
                </div>
              </div>
            );
          })}
        </dl>

        {/* Services */}
        <section className="mt-12">
          <SectionTitle eyebrow="SERVICES" title={c.servicesTitle} />
          <div className="grid gap-4 md:grid-cols-3">
            {c.services.map((s) => (
              <article key={s.no} className="flex flex-col border border-[#e1e5ea] bg-white p-5">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0b2d52]">
                    <s.icon size={21} className="text-white" aria-hidden />
                  </span>
                  <span className="text-[22px] font-bold text-[#d5dbe3]">{s.no}</span>
                </div>
                <h3 className="mt-4 text-[17px] font-bold text-[#0b2d52]">{s.title}</h3>
                <p className="mt-2 text-[13.5px] leading-[1.8] text-[#3c4652]">{s.desc}</p>
                <ul className="mt-4 space-y-1.5 border-t border-[#eef0f2] pt-4 text-[13.5px] text-[#22282f]">
                  {s.items.map((it) => (
                    <li key={it} className="flex gap-2">
                      <span
                        className="mt-[9px] h-1.5 w-1.5 shrink-0"
                        style={{ background: GOLD }}
                      />
                      {it}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-3 text-[12px] text-[#6b7683]">※ {c.scopeNote}</p>
        </section>

        {/* Lanes */}
        <section className="mt-12">
          <SectionTitle eyebrow="LANES" title={c.lanesTitle} />
          <p className="-mt-2 mb-5 max-w-[720px] text-[14px] leading-[1.8] text-[#3c4652]">
            {c.lanesLead}
          </p>
          <div className="grid gap-5 md:grid-cols-[1fr_1fr]">
            <LaneDiagram c={c} />
            <div className="border border-[#e1e5ea] p-5">
              <h3 className="text-[15px] font-bold text-[#0b2d52]">{c.flowTitle}</h3>
              <ol className="mt-4 space-y-0">
                {c.flow.map((f, i) => {
                  const Icon = flowIcons[i];
                  const last = i === c.flow.length - 1;
                  return (
                    <li key={f.h} className="relative flex gap-4 pb-5 last:pb-0">
                      {!last && (
                        <span className="absolute left-[19px] top-10 h-[calc(100%-36px)] w-px bg-[#c9d3e0]" />
                      )}
                      <span
                        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                          last
                            ? "bg-[#0b2d52] text-white"
                            : "border border-[#c9d3e0] bg-white text-[#0b2d52]"
                        }`}
                      >
                        <Icon size={18} aria-hidden />
                      </span>
                      <div className="pt-1">
                        <p className="text-[14.5px] font-bold text-[#1a1f26]">{f.h}</p>
                        <p className="text-[13px] text-[#6b7683]">{f.p}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </section>

        {/* Partnership */}
        <section className="mt-12">
          <SectionTitle eyebrow="PARTNERSHIP" title={c.partnerTitle} />
          <div className="grid gap-0 md:grid-cols-[0.9fr_1.1fr]">
            <div className="bg-[#0b2d52] px-6 py-7 text-white">
              <p className="text-[40px] font-bold leading-none" style={{ color: GOLD }} aria-hidden>
                “
              </p>
              <p className="mt-1 text-[22px] font-bold leading-snug">{c.quote}</p>
              <p className="mt-3 text-[13.5px] leading-[1.8] text-[#c9d3e0]">{c.quoteSub}</p>
              <p
                className="mt-5 border-t border-white/15 pt-4 text-[13px] leading-[1.7]"
                style={{ color: GOLD }}
              >
                {c.record}
              </p>
            </div>
            <ol className="border border-[#e1e5ea] md:border-l-0">
              {c.steps.map((s, i) => (
                <li
                  key={s.h}
                  className="flex gap-4 border-b border-[#eef0f2] px-5 py-5 last:border-b-0"
                >
                  <span className="w-8 shrink-0 text-[22px] font-bold leading-none text-[#2e5aac]">
                    0{i + 1}
                  </span>
                  <div>
                    <p className="text-[15px] font-bold text-[#1a1f26]">{s.h}</p>
                    <p className="mt-1 text-[13.5px] leading-[1.8] text-[#3c4652]">{s.p}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Company info + CTA */}
        <section className="mt-12 grid gap-5 md:grid-cols-[1.25fr_1fr]">
          <div>
            <SectionTitle eyebrow="COMPANY" title={c.infoTitle} />
            <dl className="grid grid-cols-[88px_1fr] border-t border-[#d5d9de] text-[13.5px]">
              {[
                [c.info.name, INFO_NAME],
                [c.info.address, ADDRESS[lang]],
              ].map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="border-b border-[#eef0f2] py-3 text-[#6b7683]">{k}</dt>
                  <dd className="border-b border-[#eef0f2] py-3 text-[#22282f]">{v}</dd>
                </div>
              ))}
              <dt className="border-b border-[#eef0f2] py-3 text-[#6b7683]">{c.info.tel}</dt>
              <dd className="border-b border-[#eef0f2] py-3">
                <a className="underline hover:text-[#0b2d52]" href="tel:+81362844506">
                  {TEL[lang]}
                </a>
              </dd>
              <dt className="border-b border-[#eef0f2] py-3 text-[#6b7683]">{c.info.fax}</dt>
              <dd className="border-b border-[#eef0f2] py-3 text-[#22282f]">{FAX[lang]}</dd>
              <dt className="border-b border-[#eef0f2] py-3 text-[#6b7683]">{c.info.email}</dt>
              <dd className="border-b border-[#eef0f2] py-3">
                <a className="underline hover:text-[#0b2d52]" href={`mailto:${EMAIL}`}>
                  {EMAIL}
                </a>
              </dd>
              <dt className="border-b border-[#eef0f2] py-3 text-[#6b7683]">Web</dt>
              <dd className="border-b border-[#eef0f2] py-3">
                <a className="underline hover:text-[#0b2d52]" href="https://jpn.mtlship.com/" target="_blank" rel="noopener">
                  jpn.mtlship.com
                </a>
              </dd>
            </dl>
          </div>
          <div className="flex flex-col justify-center border border-[#d5d9de] bg-[#f7f9fb] px-6 py-7 md:mt-[52px]">
            <p className="text-[17px] font-bold text-[#0b2d52]">{c.ctaTitle}</p>
            <p className="mt-2 text-[13.5px] leading-[1.8] text-[#3c4652]">{c.ctaText}</p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link
                to="/contact"
                search={{ from: "company" }}
                className="inline-flex items-center gap-1.5 bg-[#0b2d52] px-4 py-2.5 text-[13.5px] font-medium text-white hover:bg-[#0f3a6a]"
              >
                {c.ctaLink}
                <ArrowRight size={15} aria-hidden />
              </Link>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-1.5 border border-[#0b2d52] px-4 py-2.5 text-[13.5px] font-medium text-[#0b2d52] hover:bg-white"
              >
                <Mail size={15} aria-hidden />
                {EMAIL}
              </a>
            </div>
          </div>
        </section>
      </div>
    </JpPage>
  );
}
