# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## プロジェクト概要

**quiz-app** — HTML/CSS/JavaScript で構築された一般常識クイズアプリ。

## 技術スタック

- HTML / CSS / JavaScript（フレームワーク・ビルドツールなし）
- 天気機能のみ Node.js + Express サーバーを使用（APIキー保護のため）

## ファイル構成

### クイズ機能（ブラウザで直接開く）
| ファイル | 役割 |
|---|---|
| `index.html` | 画面構造。`#quiz-screen`（出題中）と `#result-screen`（結果）の2状態を `hidden` で切り替える |
| `style.css` | スタイル。正解は `.correct`（緑）、不正解は `.incorrect`（赤）クラスで色分け |
| `script.js` | ロジック。`questions` 配列に問題データを持ち、`currentIndex` と `score` で状態管理 |

### 天気機能（サーバー経由）
| ファイル | 役割 |
|---|---|
| `server.js` | Express サーバー。静的ファイル配信 + `/api/weather` エンドポイントで OpenWeatherMap をプロキシ |
| `weather.html` | 天気表示ページ |
| `weather.css` | 天気ページのスタイル（グラスモーフィズム） |
| `weather.js` | `/api/weather` を fetch して DOM に描画 |
| `.env` | `OPENWEATHER_API_KEY=xxxxx`（Git 管理外） |

## 開発の進め方

```bash
# クイズのみ（サーバー不要）
# index.html をブラウザで直接開く

# 天気機能を使う場合
# 1. .env に API キーを設定
# 2. サーバーを起動
npm start
# → http://localhost:3000/weather.html を開く
```

## 問題データの形式

`script.js` の `questions` 配列に以下の形式で追加する。

```js
{
  question: '問題文',
  choices: ['選択肢A', '選択肢B', '選択肢C', '選択肢D'],
  answer: 0,        // 正解の choices インデックス（0始まり）
  explanation: '解説文'
}
```

## APIキーの管理

`.env` はサーバー側のみで使用し、ブラウザには渡らない。`.gitignore` に `.env` と `node_modules/` を登録済み。
