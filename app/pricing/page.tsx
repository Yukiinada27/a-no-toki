export default function PricingPage() {
  return (
    <main className="container mx-auto max-w-3xl py-12 px-4">
      <h1 className="text-2xl font-semibold mb-6">料金プラン</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border rounded p-6 shadow">
          <h2 className="font-semibold text-lg mb-2">Day Pass</h2>
          <p className="text-gray-700 mb-1">24時間</p>
          <p className="text-gray-700 mb-1">¥680（税込）</p>
          <p className="text-gray-700 mb-1">上限20枚</p>
          <p className="text-gray-700">自動更新なし</p>
        </div>
        <div className="border rounded p-6 shadow">
          <h2 className="font-semibold text-lg mb-2">Week Pass</h2>
          <p className="text-gray-700 mb-1">7日間</p>
          <p className="text-gray-700 mb-1">¥2,680（税込）</p>
          <p className="text-gray-700 mb-1">上限80枚</p>
          <p className="text-gray-700">自動更新なし</p>
        </div>
      </div>
      <p className="text-xs text-gray-500 mt-2">
        無料は720p＋透かし／有料は1080p／保存は48時間で自動削除
      </p>
    </main>
  );
}