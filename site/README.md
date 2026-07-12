# 大久保ガラス店 デモサイト

営業DMで提示するための、静的1ページ型デモサイトです。実際の公式サイトではありません。

## 起動方法

静的HTMLのため、`site/` をCloudflare Pagesの公開ディレクトリとしてそのままデプロイできます。ビルドコマンドは不要です。

ローカルで確認する場合は、`site/` を任意の静的ファイルサーバーで開いてください。

## 主な編集箇所

- `index.html`: 事業者名、サービス、連絡先、文章、リンク
- `styles.css`: 配色、レイアウト、スマホ表示
- `assets/window-sash-reference.jpg`: 生成した施工参考イメージ。実施工写真ではありません。

## Cloudflare Pages設定

- Framework preset: `None`
- Build command: 空欄
- Build output directory: `site`

## 掲載前の確認事項

- 電話番号、詳細住所、対応エリア、営業時間
- 実際に対応する施工内容
- 実施工写真を利用する場合の素材許諾

`index.html` には `noindex, nofollow, noarchive` を設定しています。
