import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="container mx-auto max-w-3xl py-12 px-4 text-center">
      <h1 className="text-3xl md:text-4xl font-extrabold mb-4">
        たった数秒、写真がそっと息づく。
      </h1>
      <p className="mb-8 text-gray-700">
        『あの時を動かそう。』は、人・昆虫・魚の写真に“自然な小さな動き”を加えます。アニメ調ではありません。
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 text-left">
        <div className="p-4 border rounded shadow-sm">
          <h2 className="font-semibold mb-2">1. 写真をアップロード</h2>
          <p className="text-sm text-gray-600">お気に入りの写真を選びます。</p>
        </div>
        <div className="p-4 border rounded shadow-sm">
          <h2 className="font-semibold mb-2">2. 被写体タイプ & モーションを選択</h2>
          <p className="text-sm text-gray-600">人・昆虫・魚の種類と動きを選びます。</p>
        </div>
        <div className="p-4 border rounded shadow-sm">
          <h2 className="font-semibold mb-2">3. 生成 & ダウンロード</h2>
          <p className="text-sm text-gray-600">数秒後に動く映像が完成します。</p>
        </div>
      </div>
      <Link
        href="/app"
        className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded transition"
      >
        1枚無料で試す
      </Link>
      <div className="mt-12">
        <h2 className="font-semibold text-2xl mb-4">料金プラン</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border rounded p-6 text-left shadow">
            <h3 className="font-semibold text-lg mb-2">Day Pass</h3>
            <p className="text-gray-700 mb-1">24時間</p>
            <p className="text-gray-700 mb-1">¥680（税込）</p>
            <p className="text-gray-700 mb-1">上限20枚</p>
            <p className="text-gray-700">自動更新なし</p>
          </div>
          <div className="border rounded p-6 text-left shadow">
            <h3 className="font-semibold text-lg mb-2">Week Pass</h3>
            <p className="text-gray-700 mb-1">7日間</p>
            <p className="text-gray-700 mb-1">¥2,680（税込）</p>
            <p className="text-gray-700 mb-1">上限80枚</p>
            <p className="text-gray-700">自動更新なし</p>
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          無料は720p＋透かし／有料は1080p／保存は48時間で自動削除
        </p>
      </div>
    </main>
  );
}