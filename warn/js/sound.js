// 1. 再生したいファイルのリスト
const playlist = [
    'sound/beep.mp3',
    'sound/voice.mp4', // 音声専用ファイル（.mp3 や .m4a）を推奨
];

let currentIndex = 0;
const bgm = new Audio();

// 共通の再生処理
function playTrack(index) {
    currentIndex = index >= playlist.length ? 0 : index;

    bgm.src = playlist[currentIndex];
    bgm.load();

    bgm.play()
        .then(() => {
            const trackInfo = document.getElementById('track-info');
            if (trackInfo) {
                trackInfo.textContent = `再生中: ${playlist[currentIndex]}`;
            }
        })
        .catch(error => console.error("再生エラー:", error));
}

// 演奏終了時に次の曲へ
bgm.addEventListener('ended', () => {
    playTrack(currentIndex + 1);
});


// 2. 開始処理（関数として独立）
function startApp() {
    // A. 全画面化を実行
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
            console.warn(`全画面表示エラー: ${err.message}`);
        });
    }

    // B. オーバーレイを隠す
    const overlay = document.getElementById('overlay');
    if (overlay) {
        overlay.style.display = 'none';
    }

    // C. 音声を再生
    playTrack(currentIndex);

    // D. 1度動いたら、画面クリックでの再発火を防ぐためイベント解除
    document.removeEventListener('click', startApp);
}

// 画面のどこをクリックしてもスタート
document.addEventListener('click', startApp);