# あの時を動かそう。

このリポジトリは、写真に自然な動きを付与する Web サービス「**あの時を動かそう。**」の MVP 実装です。Next.js 14 と Tailwind CSS を使用した SPA で、Stripe によるパス型課金、S3 互換ストレージへのアップロード、Redis によるジョブキューの基盤を用意しています。生成機能はダミー実装ですが、API のインタフェースは本番利用を想定した形で固定してあります。

## 機能概要

- 写真アップロード後、対象の被写体タイプ（人／昆虫／魚）とモーションを選択して生成を実行できます。
- 無料枠は 1 枚のみ。720p の動画に斜め透かしが自動挿入されます。
- 有料パス（Day/Week）は各 24 時間／7 日間有効。枚数上限と 1 分あたり 1 枚のレート制限があります。自動更新は行われません。
- 生成結果は 48 時間で自動削除されます。
- API はダミー実装であり、外部生成サービスやストレージ・決済処理を組み込むためのスタブとして機能します。

## セットアップ

### 依存関係のインストール

```bash
pnpm install
# もしくは npm install
```

### 環境変数の設定

`.env.example` をコピーして `.env.local` を作成し、必要なキーを設定してください。

```
cp .env.example .env.local
```

設定すべき主な変数:

- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` – Stripe の公開鍵。
- `STRIPE_SECRET_KEY` – Stripe の秘密鍵。
- `STRIPE_PRICE_DAY` / `STRIPE_PRICE_WEEK` – Stripe ダッシュボードで作成した Day/Week パスの商品価格 ID。
- `S3_BUCKET`, `S3_ENDPOINT`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` – オブジェクトストレージの設定。
- `REDIS_URL` – ジョブキューおよびレート制限用 Redis の接続 URL。
- `MAIL_*` – Magic Link 認証や通知メール送信に利用するメールサービスの設定。

### 開発サーバーの起動

```bash
npm run dev
# または pnpm dev
```

ブラウザで `http://localhost:3000` を開くと、ランディングページが表示されます。`/app` にアクセスするとアップロード・生成フローを体験できます。

## ディレクトリ構成

主要なディレクトリは次の通りです。

```
a-no-toki/
├── app/                # App Router ベースのページ・API ハンドラ
│   ├── api/            # API エンドポイント (ダミー実装)
│   │   ├── upload/
│   │   │   └── route.ts
│   │   ├── generate/
│   │   │   └── route.ts
│   │   ├── job/[id]/
│   │   │   └── route.ts
│   │   ├── regenerate/
│   │   │   └── route.ts
│   │   ├── me/usage/
│   │   │   └── route.ts
│   │   └── stripe/create-checkout-session/
│   │       └── route.ts
│   ├── layout.tsx      # アプリ共通レイアウト
│   ├── page.tsx        # ランディングページ
│   ├── app/page.tsx    # 動画生成フロー
│   └── pricing/page.tsx# 料金ページ
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── next.config.mjs
├── package.json
├── README.md
└── .env.example
```

## TODO / 拡張案

- 外部生成 API（例: オリジナルモデル）の組み込み。
- AWS S3 互換のストレージ接続と署名付き URL 生成。
- Redis でのジョブキュー管理と定期的なタスク処理。
- Stripe Webhook の実装と利用状況の DB 保存。
- 課金プランの A/B テストや価格改定機能。
- 利用規約・プライバシーポリシーの本番用文面への差し替え。

## ライセンス

このリポジトリ内のコードは学習目的で提供されており、商用利用の際はご自身で適切なライセンスや法的確認を行ってください。