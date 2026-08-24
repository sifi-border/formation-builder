# Lineup Builder

サッカーのフォーメーションを選び、ピッチ上に選手を配置して名前・背番号・顔写真を編集し、PNG画像として書き出せるWebアプリです。


## 主な機能

- フォーメーション選択: 4-4-2 / 4-3-3 / 3-5-2 / 4-2-3-1
- ピッチ上の選手をドラッグして自由に位置調整
- 選手をクリックして背番号(1〜3桁)・名前・顔写真をインライン編集
- パネルの外側をクリックすると編集終了
- 「PNGとして書き出す」でピッチをそのまま画像ダウンロード

顔写真はブラウザ内でdata URLとして保持するのみで、外部サーバーへのアップロードは行いません。ページを閉じると状態は失われます(保存機能は未実装)。

## 技術構成

- [Vite](https://vite.dev/) + [React](https://react.dev/) + TypeScript
- スタイリングはCSS Modules(追加ライブラリなし)
- 選手のドラッグはPointer Eventsを直接利用(ライブラリ不使用)
- PNG書き出しは [html-to-image](https://github.com/bubkoo/html-to-image)

## ディレクトリ構成

```
src/
├── main.tsx / App.tsx / App.css   # エントリポイントとアプリ全体のレイアウト・状態管理
├── types.ts                       # Formation / Player などの型定義
├── data/
│   └── formations.ts              # フォーメーションプリセットと選手初期化ロジック
├── components/
│   ├── FormationSelector.tsx      # フォーメーション切り替えボタン
│   ├── Pitch.tsx                  # ピッチの罫線描画と選手トークンの配置
│   ├── PlayerToken.tsx            # ドラッグ可能な選手トークン(編集パネル含む)
│   └── ExportButton.tsx           # PNG書き出しボタン
└── utils/
    └── export.ts                  # ピッチDOMをPNGに変換する処理
```

## セットアップ・起動方法

```bash
npm install
npm run dev
```

表示されるURL(通常 `http://localhost:5173`)をブラウザで開いてください。

## その他のコマンド

```bash
npm run build     # 型チェック + 本番ビルド (dist/ に出力)
npm run preview   # 本番ビルドをローカルでプレビュー
npm run lint       # Oxlintによる静的解析
```
