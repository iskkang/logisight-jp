import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import type { SupabaseClient } from "@supabase/supabase-js";

import { supabasePublicServer } from "@/integrations/supabase/public.server";
import { SITE_URL as BASE_URL } from "@/lib/seo";

// reports は生成された Database 型に無い(climate.functions.ts・benchmark.functions.ts と同じ状況)。
const sb = supabasePublicServer as unknown as SupabaseClient;

type ReportRow = { period_start: string | null; published_at: string | null };

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        // 実在するルートだけを載せる。日本版で削除したルートを残したまま提出すると、
        // クローラーに 404 を渡すことになる。ルートを増減したらここも合わせて直す。
        //
        // 2026-08 時点で検索からの流入はゼロだった。原因の一つがここで、
        // /benchmark・/climate・/rail/* と、何より月次レポートの本体ページ
        // (/reports/monthly/{YYYY-MM}) が一行も載っていなかった。
        // クローラーは存在を知りようがない。
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "daily", priority: "1.0" },
          { path: "/news", changefreq: "daily", priority: "0.9" },
          { path: "/reports", changefreq: "monthly", priority: "0.9" },
          // 道具・データのページ。ここが検索の入口になる。
          // /dashboard は運賃指数・SPPI・港湾取扱量・貿易統計を一枚に束ねた総合ページで、
          // データ系ページへのハブでもある。ここに載っていなかったので追加した。
          { path: "/dashboard", changefreq: "daily", priority: "0.9" },
          { path: "/benchmark", changefreq: "monthly", priority: "0.9" },
          { path: "/rates", changefreq: "monthly", priority: "0.9" },
          { path: "/ports", changefreq: "monthly", priority: "0.9" },
          { path: "/trade", changefreq: "monthly", priority: "0.9" },
          { path: "/hs", changefreq: "monthly", priority: "0.9" },
          { path: "/climate", changefreq: "daily", priority: "0.8" },
          // /forecasts・/port-risk はまだ各ルートで noindex を指定している。
          // sitemap に載せると「索引するな」と「索引せよ」を同時に出すことになる。
          // noindex を外すときは、ここへ追加するのも忘れないこと。
          // (/climate は 2026-08-13 に日本語化を確認して外した。)
          // ■ リダイレクトする URL は載せない ★
          // /rail は元から外してあったが、同じものが 3 つ残っていた(実測):
          //   /policy      → 307 → /port-risk(しかも /port-risk は noindex)
          //   /rail/europe → 307 → /news?cat=鉄道
          //   /eurasia     → 307 → /rail/eurasia(こちらは下に載っている)
          // sitemap は「正規 URL の一覧」なのでリダイレクト URL を載せるのは規格違反で、
          // クローラーに毎回 1 ホップ余計に踏ませる。ルートはそのまま残す —— 外から
          // 来る古いリンクを受ける必要がある。
          { path: "/rail/americas", changefreq: "weekly", priority: "0.7" },
          { path: "/rail/eurasia", changefreq: "weekly", priority: "0.7" },
          { path: "/contact", changefreq: "yearly", priority: "0.6" },
          { path: "/about", changefreq: "monthly", priority: "0.5" },
          { path: "/company", changefreq: "monthly", priority: "0.5" },
          { path: "/methodology", changefreq: "monthly", priority: "0.5" },
          { path: "/faq", changefreq: "monthly", priority: "0.5" },
          { path: "/privacy", changefreq: "yearly", priority: "0.3" },
        ];

        // 月次レポートの本体ページ。サイトで最も中身のあるページであり、
        // 共有・被リンクの受け皿でもある。ここが欠けていたのが最大の穴だった。
        try {
          const { data } = await sb
            .from("reports")
            .select("period_start,published_at")
            .eq("type", "monthly")
            .eq("lang", "ja")
            .order("period_start", { ascending: false })
            .limit(60);
          for (const row of (data ?? []) as ReportRow[]) {
            const month = String(row.period_start ?? "").slice(0, 7); // "2026-06-01" → "2026-06"
            if (!/^\d{4}-\d{2}$/.test(month)) continue;
            entries.push({
              path: `/reports/monthly/${month}`,
              lastmod: row.published_at ?? undefined,
              changefreq: "monthly",
              priority: "0.9",
            });
          }
        } catch {
          // ignore — still emit core routes
        }

        // 条件は /news 一覧(news.functions.ts)と同じに揃える ★
        // sitemap は「うちがリンクしているページの一覧」であるべきだ。一覧から外す
        // daily_card や、本文も要旨も無い外部記事を sitemap にだけ載せると、どこからも
        // リンクされない孤立 URL と、原文へ転送される URL(article.$slug.tsx の redirect)
        // をクローラーに申告することになる。
        //
        // 件数は直近 50 件に絞る ★
        // 以前は上限を外して 1,000 件(実際には Supabase の 1 リクエスト上限で 1,000 行)を
        // 載せていたが、載せた記事のほとんどが転載・要約で、独自の本文を持たない。
        // Search Console では 1,128 URL 中 1,095 が未登録(「クロール済み — インデックス
        // 未登録」451、「検出 — インデックス未登録」643)で、3 か月のクリックは 0 だった。
        // sitemap に古い記事まで並べると、クロールの割り当てが薄い要約記事に食われ、
        // データ・ツールのページに回らなくなる。直近 50 件に限れば「新しい記事の入口」は
        // 保ちつつ、古い要約記事を「クロール済み — インデックス未登録」に積み上げない。
        // 直近 48 時間の記事は /news-sitemap.xml が専用に受け持つ。
        try {
          const { data } = await supabasePublicServer
            .from("maritime_news")
            .select("id,slug,published_at")
            // 日本語の記事だけ。この一行が抜けていて、韓国語スラッグの記事 500 件が
            // 日本版の sitemap に載っていた。日本側にその記事は無いので全て 404 になり、
            // クローラは「無いページ」を 500 件教えられていたことになる。
            // reports 側には最初から入っている条件で、ここだけ落ちていた。
            .eq("lang", "ja")
            .or("agent_type.is.null,agent_type.neq.daily_card")
            // 外部記事は本文か要旨のどちらかがあれば載せる。日本媒体の収集は転載許可が
            // 無く本文を保存しないので、本文だけを見ると記事が丸ごと消える。
            .or(
              "agent_type.is.null,agent_type.neq.external,and(content.not.is.null,content.neq.),and(summary.not.is.null,summary.neq.)",
            )
            .like("url", "http%")
            .order("published_at", { ascending: false, nullsFirst: false })
            .limit(50);
          for (const row of data ?? []) {
            const param = row.slug && row.slug.length > 0 ? row.slug : String(row.id);
            entries.push({
              // sitemap 規格上 <loc> は percent-エンコード必須 —— 生の日本語だと誤って fetch される
              path: `/article/${encodeURIComponent(param)}`,
              lastmod: row.published_at ?? undefined,
              changefreq: "monthly",
              priority: "0.6",
            });
          }
        } catch {
          // ignore — still emit core routes
        }

        // /news のページ送り・カテゴリ別の一覧(?page=…・?cat=…)は載せない ★
        // 以前は 42 本のページ送り・カテゴリ URL(実測)を並べていたが、中身は同じ記事の
        // 並べ替えで、固有の内容を持たない。sitemap に置くとクロールの割り当てを
        // 記事詳細から奪うだけだった。一覧は HTML 内のリンクから辿れるので、
        // クローラーにとって到達不能になるわけではない。/news 本体は上の entries に残す。

        // <loc> は XML なので & を escape する ★
        // 記事スラッグは percent-エンコードして入れるが、生の & が混ざると
        // sitemap 全体が XML のパース失敗で拒否されるため、念のため通す。
        const xmlEscape = (v: string) =>
          v
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&apos;");

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${xmlEscape(`${BASE_URL}${e.path}`)}</loc>`,
            e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
