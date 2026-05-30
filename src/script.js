"use strict";

let ctx;
let prob = 0.97;   // ★ 最初はほとんど落ちない（難易度低）
let basketX = 0;
let timerId = NaN;

let basket, chick, egg1, egg2, back, worm;
let eggs = [];
let worms = [];

let life = 3; // ライフ3つ

onload = function () {
  ctx = document.getElementById("field").getContext("2d");
  ctx.font = "32px 'Times New Roman'";

  basket = document.getElementById("basket");
  chick  = document.getElementById("chick");
  egg1   = document.getElementById("egg1");
  egg2   = document.getElementById("egg2");
  back   = document.getElementById("back");
  worm   = document.getElementById("worm");

  timerId = setInterval(tick, 50);

  window.onmousemove = (e) => {
    basketX = e.clientX;
  };
};

function tick() {
  // 背景
  ctx.drawImage(back, 0, 0, 600, 600);

  // ライフ表示
  ctx.fillStyle = "red";
  ctx.font = "28px 'Times New Roman'";
  ctx.fillText("♡".repeat(life), 20, 40);

  // カゴ
  ctx.drawImage(basket, basketX - 50, 500, 100, 80);

  // ★ 卵 or 芋虫を追加（芋虫15%）
  if (Math.random() > prob) {
    const r = Math.random();
    if (r < 0.85) {
      eggs.push({ x: Math.random() * 500, y: 1 });
    } else {
      worms.push({ x: Math.random() * 500, y: 1 });
    }
  }

  // ★ 卵の処理（落としてもライフ減）
  eggs.forEach((e) => {
    e.y += 3; // ★ ゆっくり落下

    // chick（60%・上に表示）
    if (e.y < 150) {
      const scale = 0.6;
      ctx.drawImage(chick, e.x, 0, chick.width * scale, chick.height * scale);
    } else {
      ctx.drawImage(egg1, e.x, e.y, 60, 75);
    }

    // キャッチ判定（スコアは増えない）
    if (
      e.y > 400 &&
      e.y < 600 &&
      e.x > basketX - 50 &&
      e.x < basketX + 50
    ) {
      e.remove = true;
    }

    // ★ 卵を落としたらライフ −1
    if (e.y > 550) {
      e.remove = true;
      life--;

      if (life <= 0) {
        clearInterval(timerId);
        ctx.fillText("GAME OVER", 200, 300);
        ctx.drawImage(egg2, e.x - 40, 500, 80, 80);
      }
    }
  });

  eggs = eggs.filter((e) => !e.remove);

  // ★ 芋虫の処理（キャッチでライフ減）
  worms.forEach((w) => {
    w.y += 3; // ★ ゆっくり落下
    ctx.drawImage(worm, w.x, w.y, 60, 60);

    if (
      w.y > 400 &&
      w.y < 600 &&
      w.x > basketX - 50 &&
      w.x < basketX + 50
    ) {
      w.remove = true;
      life--;

      if (life <= 0) {
        clearInterval(timerId);
        ctx.fillText("GAME OVER", 200, 300);
      }
    }
  });

  worms = worms.filter((w) => !w.remove);

  // ★ 難易度上昇（ゆっくり）
  prob -= 0.00005;
}
