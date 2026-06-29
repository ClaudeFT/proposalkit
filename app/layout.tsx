import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ProposalKit — AIが10秒で提案書・見積書を作る",
  description: "Web制作・システム開発フリーランサーのための AI提案書生成ツール。クライアント情報を入れるだけで、プロ品質の提案書・見積書を即座に作成。無料から使えます。",
  keywords: ["提案書 自動作成", "見積書 AI", "フリーランス 提案書", "web制作 見積書", "AI proposal generator"],
  openGraph: {
    title: "ProposalKit — AIが10秒で提案書・見積書を作る",
    description: "Web制作・システム開発フリーランサーのための AI提案書生成ツール",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full antialiased">
      <body className={`${geist.className} min-h-full bg-gray-50`}>{children}</body>
    </html>
  );
}
