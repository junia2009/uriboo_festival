# 宵祭り ｜ うりぼう神社

[参道を歩く](https://junia2009.github.io/uriboo_festival/)

架空の神社を舞台にした、一人称視点の夏祭り。町家の並ぶ参道に12軒の夜店があります。制限時間のない散策と、金魚すくい・かき氷・太鼓遊びが楽しめます。祭り印はブラウザ内に保存されます。境内ではいつでも花火を見上げられます。

- スマホは左下のスティックで歩き、画面ドラッグで見回します。近くの屋台の名前をタップすると入店できます。
- PCはWASDで歩き、ドラッグで視点を動かします。Eで入店、Escで戻ります。
- 金魚は狙ってタップ、かき氷は金色の帯でタップ、太鼓は白い輪がふちに重なった時にタップします。
- WebGL 2 対応ブラウザが必要です。音は入場後に右上で切り替えられます。

## 開発

Node.js 22 以上で npm ci と npm run build を実行し、生成された app.js とソースを一緒にコミットします。ローカルでは python -m http.server 8000 を起動し、http://localhost:8000/ を開きます。main への push で GitHub Actions が公開ファイルを GitHub Pages に配信します。

街と操作は festival.js、屋台と音は stalls.js、画面構成は index.html にあります。3Dモデル・質感・音はプログラム内で生成しています。[Three.js](https://threejs.org/) のライセンスは THREE-LICENSE.txt を参照してください。

## Blender で街を編集する

[Yoimatsuri.blend](art/Yoimatsuri.blend) を Blender 4.3 以降で開きます。暖簾の画像はファイル内に格納済みです。町家・屋台・提灯・神社・参道の各コレクションに分けています。単位はメートル、奥行き方向は +Y です。同じメッシュを共有する部品は編集モードでまとめて変更できます。

保存後、リポジトリのルートで以下を実行し、生成した sando.glb と編集した .blend を一緒にコミットします。

```sh
blender -b art/Yoimatsuri.blend --python-exit-code 1 -P art/export.py
```

人物、商品、空、石畳の表面、光のにじみ、打ち上げ花火はゲーム側で加えます。屋台の位置を変えるときは festival.js の判定と商品も移動してください。

初期モデルを再生成する場合のみ blender -b --python-exit-code 1 -P art/build.py を使用します。手作業の変更も上書きするため先にバックアップしてください。暖簾を描き直す場合は Pillow と Noto Serif CJK JP Bold を用意し python art/signs.py を実行してから再生成します。
