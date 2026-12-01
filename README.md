# myapp（第4回・第5回 Express実習）

## ローカルで実行
    npm install
    npm start        # http://localhost:3000 と /hello を確認、Ctrl+C で停止

## GitHub へ push（第4回）
    git init
    git add .
    git commit -m "first commit"
    git branch -M main
    git remote add origin https://github.com/(自分のアカウント)/express.git
    git push origin main

## サーバへデプロイ（第4回）
bin/www の '3000' を割り当てられたポート番号に変更してから push。
    ssh (ユーザー名)@(IPアドレス)
    git clone https://github.com/(自分のアカウント)/express.git
    cd express && npm install && npm start
    # ブラウザで http://(IPアドレス):(ポート番号)/ と /hello

## 更新時（第5回）
    git add . && git commit -m "add hello page" && git push origin main
    # サーバ側: cd express && git pull && npm start

---
# 第8回レポート：YesNo API 連携（/yesno）

追加・変更したファイル：`routes/yesno.js`（新規）、`app.js`（2行追加）、`package.json`（request追加）

## ① ローカルで確認（任意）
    cd myapp
    npm install
    npm start
    # ブラウザで http://localhost:3000/yesno を開く（リロードのたびに answer / image が変わる）
    # Ctrl+C で停止

## ② bin/www のポート番号を自分の番号に変更してから GitHub へ push
    git add .
    git status
    git commit -m "add yesno api"
    git push origin main

## ③ サーバで実行
    ssh (ユーザー名)@(IPアドレス)
    cd express
    git stash
    git pull
    npm install
    npm start

## ④ 動作確認（ここで画面キャプチャ）
    ブラウザ:  http://(IPアドレス):(ポート番号)/yesno
    例: {"answer":"yes","forced":false,"image":"https://yesno.wtf/assets/yes/....gif"}

## ⑤ 提出
- GitHubリポジトリのURL を第8回レポートxlsxに記入
- 画面キャプチャ(png/jpg)とxlsxを「学籍番号_氏名_第8回レポート.拡張子」の名前で提出
