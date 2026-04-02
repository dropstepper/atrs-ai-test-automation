# AI x テスト自動化 開発環境構築マニュアル（Windows 11版）

本マニュアルは、テスト自動化とAIを活用した開発を行うためのPCセットアップ手順書です。順番通りに進めてください。

## STEP 1：Node.js のインストール
Playwrightなどのツールを動かすための土台となるソフトウェアです。

1. Node.js公式サイト（ https://nodejs.org/ja/download/ ）にアクセスします。
2. 「LTS（推奨版）」のWindows用インストーラーをダウンロードし、実行してすべて「Next（次へ）」でインストールを完了させます。

[インストール確認]
Windowsの「コマンドプロンプト」または「PowerShell」を開き、以下のコマンドを入力してEnterを押します。
node -v
バージョン番号（例：v20.x.x など）が表示されれば成功です。

## STEP 2：VS Code（Visual Studio Code）のインストールと初期設定
プログラムを書いたり、各種ツールを操作したりするためのメインのコードエディタです。

### 1. インストールの手順と重要設定
1. VS Code公式サイト（ https://code.visualstudio.com/ ）にアクセスし、「Download for Windows」をクリックします。
   ※個人PCで安全に使える「User Installer (x64)」が自動的にダウンロードされます。
2. ダウンロードしたファイルを実行し、「次へ」を進めます。
3. [重要] 「追加タスクの選択」画面が出たら、以下のすべてにチェックを入れてください。
   - デスクトップ上にアイコンを作成する
   - エクスプローラーのファイル コンテキスト メニューに「Codeで開く」追加
   - エクスプローラーのディレクトリ コンテキスト メニューに「Codeで開く」追加
   - サポートされているファイルの種類のエディターとして登録する
   - PATHへの追加
4. インストールを完了させ、VS Codeを起動します。

[補足：なぜこの設定をするのか]
* 「Codeで開く」の追加： フォルダの何もない場所を右クリックして一発でVS Codeを開けるようになり、作業効率が劇的に上がります。
* 「PATHへの追加」： ターミナルから code というコマンドでVS Codeを起動できるようになる必須設定です。

### 2. 日本語化とセキュリティ設定
1. VS Code左側の「四角が4つ並んだアイコン（拡張機能）」をクリックします。
2. 検索窓に Japanese と入力し、Microsoft公式の「Japanese Language Pack for Visual Studio Code」を「Install」します。
3. 右下に「Change Language and Restart」と表示されるのでクリックして再起動すると、日本語化が完了します。
4. [重要] 拡張機能のセキュリティ対策として、設定画面（Ctrl + ,）を開き、検索窓に Auto Update と入力します。「All Extensions」に設定されているか確認してください（古い拡張機能の脆弱性リスクを防ぐためです）。

## STEP 3：Gitのインストールと初期設定
ソースコードの変更履歴を管理し、チームで共有するための必須ツールです。

### 1. インストール手順
1. Git公式サイト（ https://git-scm.com/ ）から「Download for Windows」->「64-bit Git for Windows Setup」をダウンロードして実行します。
2. インストール時の設定は多数ありますが、以下の項目のみ注意して変更し、それ以外は「Next」で進めてください。
   - 初期ブランチ名：「Override the default branch name for new repositories」を選び、main と入力する。
   - PATHの設定：「Git from the command line and also from 3rd-party software」を選択。
   - SSHクライアント：「Use bundled OpenSSH」を選択。
   - HTTPS通信のSSL：「Use the native Windows Secure Channel library」を選択。
   - 改行コード：「Checkout Windows-style, commit Unix-style line endings」を選択。
   - ターミナル：「Use MinTTY」を選択。
   - git pullの動作：「Fast-forward or merge」を選択。
   - 認証情報：「Git Credential Manager」を選択。
   - 追加オプション：「Enable file system caching」のみチェック。

[補足：なぜこの設定をするのか]
* ブランチ名を main にする： 現在のGitHubの標準ルールに合わせるためです。
* 改行コードの変換： ローカル（Windows）ではCRLFで編集し、コミット時に自動でLF（Linux標準）に変換させることで、Docker環境等でのエラーを防ぎます。
* Git Credential Manager： GitHub等のパスワードを安全に保存し、毎回入力する手間を省きます。

### 2. インストール確認と初期設定
1. 開いているVS Codeやターミナルを一度すべて閉じ、パソコンを再起動（またはVS Codeを再起動）してください。これをしないと設定が反映されません。
2. VS Codeを開き、上部メニューの「ターミナル」->「新しいターミナル」を開きます。
3. 以下のコマンドを入力し、エラーが出ずバージョンが出れば成功です。
   git --version
4. 続けて以下のコマンドを1行ずつ実行し、ユーザー情報を登録します（名前とアドレスをご自身のものに変更してください）。
   git config --global user.name "自分の名前(ローマ字)"
   git config --global user.email "自分のメールアドレス"

## STEP 4：VS Code 拡張機能のインストール
VS Codeの左側「拡張機能」アイコンから、以下のツールを検索してインストールします。

### 1. Mermaid（図解作成ツール）
設計図をプレビューしたり、GUIで作成したりするための機能です。以下の2つをインストールします。
- Markdown Preview Mermaid Support（作者: Matt Bierner）
- Mermaid Graphical Editor（作者: corschenzi）

### 2. Postman（APIテストツール）
VS Code上でAPIの通信テストを行うための機能です。
- 検索窓で Postman と検索し、公式のものをインストールします。
- インストール後、左側のサイドバーに追加されたPostmanアイコンをクリックし、お持ちのアカウント（Googleアカウント等）でサインイン（ログイン）してください。
※万が一、Postmanの画面が真っ白になる場合は、VS Codeの設定（Ctrl + ,）から Http: Proxy Support と検索し、override に変更すると直ります。

### 3. Playwright（E2Eテスト自動化）
画面操作のテストを自動化するための拡張機能です。
- 検索窓で Playwright Test for VSCode を検索し、インストールします。

### 4. Claude Code（AIエージェント）
AIにコードを書かせるための機能です。
- 検索窓で Claude Code を検索し、インストールします。
- [起動方法] キーボードの Ctrl + Shift + P を同時に押してコマンドパレットを開き、Claude Code と入力して「Open in New Tab」を選択すると起動します。初回はAnthropicアカウントでのログインが必要です。

## STEP 5：Playwright 本体のインストール
VS Code拡張機能を入れた後、Playwrightを動かすための本体をプロジェクトにインストールします。

1. VS Codeを開き、キーボードの Ctrl + Shift + P を同時に押して「コマンドパレット」を開きます。
2. 検索窓に Test: Install Playwright と入力し、表示されたものをクリックします。
3. ブラウザの種類などを選ぶ画面が出ますが、そのまま「OK」を押して進めます。
4. ターミナルが開き、必要なファイルが自動的にダウンロード・インストールされます。
