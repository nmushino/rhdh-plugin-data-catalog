# rhdh-plugin-data-catalog

Red Hat Developer Hub の動的プラグインです (フロントエンド、プラグイン ID `data-catalog`)。
「データカタログ」の画面 (`DataCatalogContent`) で、エンティティに対応する OpenMetadata の画面へのリンクを表示します。

## 表示の決まり方

- リンク先は、注釈 `openmetadata/explore-url` があればその値です。なければ `spec.system` (`a-cluster` など) に応じた画面で、OpenMetadata のホストは `app.baseUrl` から組み立てます。

## ビルド

```bash
yarn install
```

```bash
yarn tsc
```

```bash
yarn build
```

```bash
yarn export-dynamic
```

`rhdh-config.yaml` は Developer Hub への組み込みの設定例です。詳しくは `BUILD.md` を参照してください。
