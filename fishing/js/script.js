document.addEventListener('DOMContentLoaded', () => {
  // 1. パスワードの表示・非表示切り替え
  const togglePasswordCheckbox = document.querySelector('.checkbox-label input[type="checkbox"]');
  const passwordInput = document.getElementById('login-password');

  if (togglePasswordCheckbox && passwordInput) {
    togglePasswordCheckbox.addEventListener('change', (e) => {
      passwordInput.type = e.target.checked ? 'text' : 'password';
    });
  }

  // 2. ソフトウェアテンキー制御
  const keypadToggleBtn = document.getElementById('toggle-keypad');
  const keypadContainer = document.getElementById('virtual-keypad');
  const keypadCloseBtn = document.getElementById('close-keypad');
  const keypadGrid = document.getElementById('keypad-grid');
  const keypadBackspaceBtn = document.getElementById('keypad-backspace');
  const keypadClearBtn = document.getElementById('keypad-clear');

  if (keypadToggleBtn && keypadContainer && passwordInput) {
    
    // 数字配列をシャッフルする関数（セキュリティ向上）
    const shuffleArray = (array) => {
      const clone = [...array];
      for (let i = clone.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [clone[i], clone[j]] = [clone[j], clone[i]];
      }
      return clone;
    };

    // テンキーのボタン生成
    const renderKeypad = () => {
      keypadGrid.innerHTML = '';
      const numbers = shuffleArray([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);

      numbers.forEach((num) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'keypad-num';
        btn.textContent = num;

        btn.addEventListener('click', () => {
          passwordInput.value += num;
          passwordInput.focus();
        });

        keypadGrid.appendChild(btn);
      });
    };

    // テンキー表示/非表示切り替え
    keypadToggleBtn.addEventListener('click', () => {
      const isHidden = keypadContainer.classList.contains('hidden');
      if (isHidden) {
        renderKeypad(); // 開くたびに数字をシャッフル
        keypadContainer.classList.remove('hidden');
      } else {
        keypadContainer.classList.add('hidden');
      }
    });

    // 閉じるボタン
    if (keypadCloseBtn) {
      keypadCloseBtn.addEventListener('click', () => {
        keypadContainer.classList.add('hidden');
      });
    }

    // 一文字削除ボタン
    if (keypadBackspaceBtn) {
      keypadBackspaceBtn.addEventListener('click', () => {
        passwordInput.value = passwordInput.value.slice(0, -1);
        passwordInput.focus();
      });
    }

    // 全削除ボタン
    if (keypadClearBtn) {
      keypadClearBtn.addEventListener('click', () => {
        passwordInput.value = '';
        passwordInput.focus();
      });
    }
  }

  // 3. フォーム送信時バリデーション
  const form = document.querySelector('form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const branchInput = document.querySelector('.input-group-row .input-field:nth-child(1) input');
      const accountInput = document.querySelector('.input-group-row .input-field:nth-child(2) input');
      const contractInput = document.querySelector('.input-field:not(.input-group-row .input-field) input');

      const isBranchAccountSet = branchInput.value.trim() !== '' && accountInput.value.trim() !== '';
      const isContractSet = contractInput.value.trim() !== '';

      if (!isBranchAccountSet && !isContractSet) {
        alert('「店番・口座番号」または「ご契約番号」のいずれかを入力してください。');
        return;
      }

      if (passwordInput.value.trim() === '') {
        alert('ログインパスワードを入力してください。');
        passwordInput.focus();
        return;
      }

      alert('ログイン処理を開始します。');
    });
  }
});