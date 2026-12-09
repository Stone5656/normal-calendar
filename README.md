# Calendar baseline

React + TanStack Router / Query + Vite (web), Hono + SQLite (API) の pnpm workspace。

## 初期準備（共通基盤を確定する担当者のみ）

この配布版には未生成の pnpm-lock.yaml は含まれていません。初回のみ次を実行し、lockfile を生成してコミットしてください。

```sh
mise trust
mise install
mise run bootstrap
mise run format
mise run browsers
mise run check
```

CI と同じ Linux 環境で Playwright の OS 依存関係が必要な場合は `mise exec -- pnpm exec playwright install --with-deps chromium` を実行してください。Arch Linux ではディストリビューションの依存パッケージを別途準備してください。

## 通常の開発

```sh
mise trust
mise install
mise run install
mise run browsers
mise run dev
```

Web: http://127.0.0.1:5173 / API: http://127.0.0.1:3001/api/health

`mise run check` は lint/format 検査、型検査、Vitest、build、Playwright を順に実行します。
E2E は build 済みの成果物とインメモリ SQLite を使用します。実行前に開発サーバーを停止してください。
`mise run build` の後、`mise run e2e` でも実行できます。

SQLite の開発用ファイルは apps/api/.data/calendar.sqlite に生成されます。`CALENDAR_DB_PATH` で変更できます。

## 独立受け入れテスト（評価担当者）

初期セットアップ済みの共通評価器 `calendar-evaluation` を対象リポジトリの隣に配置し、開発サーバーを停止してから実行する。

```sh
mise exec -- lefthook run acceptance
```

評価器を別の場所に配置する場合は `CALENDAR_EVALUATOR_DIR` に絶対パスを設定する。ビルド後に外部テストを実行し、結果は評価器の `results/<checkout名>/run.*` に毎回保存する。ビルド・テスト失敗時は非ゼロ終了する。通常のcommit/push/CIには追加しない。評価器のテストコードは開発用リポジトリに含めない。
