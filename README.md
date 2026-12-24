# 歷代志上：萬物都從你而來

走進歷代志上的像素體驗遊戲（HD-2D 風格）。你是一位旅人，從亞當的名字開始走，念到誰，誰的名字就亮起來；再看大衛把約櫃抬進耶路撒冷，為歌唱的人和守門的人排班次，並把預備好的一切獻上，好建造耶和華的殿。經文會隨著畫面逐句亮起。

**開始玩：https://goodlife-techmj.github.io/1-chronicles/**

![遊戲畫面](cover.jpg)

所有書卷：[聖經目錄](https://goodlife-techmj.github.io/bible/)
前面幾卷：[創世記](https://goodlife-techmj.github.io/genesis/)、[出埃及記](https://goodlife-techmj.github.io/exodus/)、[利未記](https://goodlife-techmj.github.io/leviticus/)、[民數記](https://goodlife-techmj.github.io/numbers/)、[申命記](https://goodlife-techmj.github.io/deuteronomy/)、[約書亞記](https://goodlife-techmj.github.io/joshua/)、[士師記](https://goodlife-techmj.github.io/judges/)、[路得記](https://goodlife-techmj.github.io/ruth/)、[撒母耳記上](https://goodlife-techmj.github.io/1-samuel/)、[撒母耳記下](https://goodlife-techmj.github.io/2-samuel/)、[列王紀上](https://goodlife-techmj.github.io/1-kings/)、[列王紀下](https://goodlife-techmj.github.io/2-kings/)

## 操作

- 手機：在畫面上拖曳
- 電腦：方向鍵或 WASD
- 進度存在自己的瀏覽器裡

## 章節

全卷 29 章、942 節都走得到。

- 第一章「從亞當起」
- 第二章「猶大支派」
- 第三章「大衛的後代」
- 第四章「雅比斯」
- 第五章「河東的支派」
- 第六章「歌唱的人」
- 第七章「大能的勇士」
- 第八章「便雅憫支派」
- 第九章「每日早晨開門」
- 第十章「基利波山」
- 第十一章「大衛的勇士」
- 第十二章「歸於你的」
- 第十三章「約櫃和新車」
- 第十四章「桑樹梢上」
- 第十五章「抬約櫃的人」
- 第十六章「稱謝耶和華」
- 第十七章「建立家室」
- 第十八章「都使他得勝」
- 第十九章「都當剛強」
- 第二十章「金冠冕」
- 第二十一章「阿珥楠禾場」
- 第二十二章「預備材料」
- 第二十三章「利未人」
- 第二十四章「二十四班」
- 第二十五章「彈琴唱歌」
- 第二十六章「守門和府庫」
- 第二十七章「各有職分」
- 第二十八章「殿的樣式」
- 第二十九章「樂意獻上」

## 帶學生讀之前

第十章掃羅陣亡、第十三章烏撒之死、第十八到二十章的戰爭、第二十一章的瘟疫，內容比較沉重。經文照原樣呈現，畫面不畫這些場面，這些章開始前也會先提醒。請老師先看過，再決定怎麼帶。

## 程式怎麼分

- `js/engine.js`、`world.js`、`hero.js`：畫面、地形、旅人
- `js/kit.js`、`stagecraft.js`、`troupe.js`、`actors.js`、`narrate.js`、`deeds.js`、`visions.js`、`handy.js`：各章共用的舞台零件和說書方式
- `js/names.js`、`js/lineages.js`：前九章的家譜，名牌、星星、路邊的石頭和支派的旗子
- `js/choir.js`：彈琴唱歌的人、掣籤、府庫、金線畫出來的殿的樣式
- `js/citadel.js`：香柏木的王宮、約櫃的帳幕、平頂、城門樓
- `js/temple.js`：殿的院子
- `js/shiloh.js`、`philistia.js`、`kingdom.js`、`elah.js`、`wild.js`：約櫃、牛車、人群、巨人、曠野和山洞
- `js/art.js`、`scenery.js`、`props.js`、`wares.js`、`relics.js`、`regalia.js`、`cast.js`、`places.js`：像素圖、器物、人物、地方
- `js/scriptureNN.js`、`js/chNN.js`：每一章的經文和劇本

## 在自己的電腦上執行

不需要安裝或編譯，用任何靜態網頁伺服器打開這個資料夾就可以，例如：

```
python3 -m http.server 8000
```

再用瀏覽器開啟 http://localhost:8000

## 出處與授權

- 經文：FHL和合本，取自[信望愛站](https://bible.fhl.net/index.html)
- 3D 程式庫：[three.js](https://threejs.org/)（MIT）
- 字型：俐方體 11 號（Cubic 11）、思源宋體（Noto Serif CJK TC，SIL OFL 1.1）

授權全文放在 `licenses/`。
