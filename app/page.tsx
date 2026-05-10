export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 p-8 font-sans text-gray-800">
      <div className="max-w-4xl mx-auto">
        
        {/* ヘッダー部分 */}
        <header className="mb-12 text-center mt-10">
          <h1 className="text-4xl font-bold text-slate-800 mb-4">檀上裕のポートフォリオ</h1>
          <p className="text-lg text-slate-600">
            Next.jsとTailwind CSSで作成した最初のウェブサイトです。
          </p>
        </header>

        {/* コンテンツ部分（3つのカード） */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* カード1：研究・学業 */}
          <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-blue-500 hover:shadow-md transition-shadow">
            <h2 className="text-xl font-bold mb-3 text-slate-800">学業・研究活動</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              感染症や薬剤耐性（AMR）に関するデータ分析や、臨床実習での学び、学会発表の記録をまとめるスペースです。
            </p>
          </div>

          {/* カード2：クリエイティブ */}
          <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-purple-500 hover:shadow-md transition-shadow">
            <h2 className="text-xl font-bold mb-3 text-slate-800">動画制作プロジェクト</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              DaVinci Resolveを活用したYouTube動画の編集実績や、各種切り抜きチャンネルの運用記録を掲載します。
            </p>
          </div>

          {/* カード3：趣味・部活動 */}
          <div className="bg-white p-6 rounded-xl shadow-sm border-t-4 border-emerald-500 hover:shadow-md transition-shadow">
            <h2 className="text-xl font-bold mb-3 text-slate-800">ゴルフ・部活動</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              週末のラウンド記録や、使用しているクラブのセッティング、大会でのスコア記録などを残すログです。
            </p>
          </div>

        </section>
      </div>
    </main>
  );
}