document.addEventListener('DOMContentLoaded', () => {
    let highestZIndex = 100;
    let currentWindow = null;
    let offsetX = 0;
    let offsetY = 0;

    const windows = document.querySelectorAll('.window');
    const taskbarHeight = 48; // タスクバーの高さ

    windows.forEach((win) => {
        // --- 1. ランダム位置の決定 ---
        const winWidth = win.offsetWidth || 500;
        const winHeight = win.offsetHeight || 400;

        // 画面外に飛び出さない位置を計算
        const maxX = Math.max(0, window.innerWidth - winWidth);
        const maxY = Math.max(0, window.innerHeight - winHeight - taskbarHeight);

        const randomX = Math.floor(Math.random() * maxX);
        const randomY = Math.floor(Math.random() * maxY);

        win.style.left = `${randomX}px`;
        win.style.top = `${randomY}px`;

        // --- 2. 2つ目のウィンドウを最前面にする ---
        if (win.classList.contains('window-top')) {
            highestZIndex += 10;
            win.style.zIndex = highestZIndex;
        } else {
            win.style.zIndex = 10;
        }

        // --- 3. ドラッグ＆ドロップ機能 ---
        const header = win.querySelector('.window-header');

        if (header) {
            header.addEventListener('mousedown', (e) => {
                // 閉じるボタンなどを押したときは移動させない
                if (e.target.closest('.close-btn')) return;

                currentWindow = win;

                // クリックされたウィンドウを一番手前に持ってくる
                highestZIndex++;
                win.style.zIndex = highestZIndex;

                offsetX = e.clientX - win.offsetLeft;
                offsetY = e.clientY - win.offsetTop;
            });
        }
    });

    // マウス移動（ドラッグ処理）
    document.addEventListener('mousemove', (e) => {
        if (!currentWindow) return;

        currentWindow.style.left = `${e.clientX - offsetX}px`;
        currentWindow.style.top = `${e.clientY - offsetY}px`;
    });

    // マウスを離したとき
    document.addEventListener('mouseup', () => {
        currentWindow = null;
    });
});