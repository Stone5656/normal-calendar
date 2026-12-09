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
