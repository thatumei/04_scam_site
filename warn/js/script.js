let highestZIndex = 10; // 手前に出すための重なり順の基準値
let currentWindow = null;
let offsetX = 0;
let offsetY = 0;

// 画面内にあるすべてのウィンドウを取得
const windows = document.querySelectorAll('.window');

windows.forEach(win => {
  const header = win.querySelector('.window-header');

  // ヘッダーを押したときの処理
  header.addEventListener('mousedown', (e) => {
    // 閉じるボタン（✕）を押したときはドラッグしない
    if (e.target.classList.contains('close-btn')) return;

    currentWindow = win;
    
    // クリックされたウィンドウの重ね順（z-index）を一番上にする
    highestZIndex++;
    win.style.zindex = highestZIndex;

    // マウス位置のズレを記録
    offsetX = e.clientX - win.offsetLeft;
    offsetY = e.clientY - win.offsetTop;
  });
});

// マウスを動かしているときの処理（画面全体で監視）
document.addEventListener('mousemove', (e) => {
  if (!currentWindow) return;

  currentWindow.style.left = `${e.clientX - offsetX}px`;
  currentWindow.style.top = `${e.clientY - offsetY}px`;
});

// マウスを離したときの処理
document.addEventListener('mouseup', () => {
  currentWindow = null;
});
