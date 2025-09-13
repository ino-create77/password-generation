const inputPass = document.querySelector("#inputPass");
const btn = document.querySelector("#btn");
const passsize = document.querySelector("#pass-size");

btn.addEventListener("click", creatPass);

function creatPass() {
  const minLengths = {
    lowercase: parseInt(document.getElementById('lowercaseMin').value), // ページで指定した英小文字の最低文字数（デフォルトは4文字）
    uppercase: parseInt(document.getElementById('uppercaseMin').value), // ページで指定した英大文字の最低文字数（デフォルトは3文字）
    numbers: parseInt(document.getElementById('numbersMin').value), // ページで指定した数字の最低文字数（デフォルトは2文字）
    symbols: parseInt(document.getElementById('symbolsMin').value)
  };

  const passLength = Object.values(minLengths).reduce((acc, cur) => acc + cur, 0); // 最低文字数の合計を計算

  let password = '';

  // 英小文字を追加
  password += generateCharacters("abcdefghijklmnopqrstuvwxyz", minLengths.lowercase);

  // 英大文字を追加
  password += generateCharacters("ABCDEFGHIJKLMNOPQRSTUVWXYZ", minLengths.uppercase);

  // 数字を追加
  password += generateCharacters("0123456789", minLengths.numbers);

  // 記号を追加
  password += generateCharacters("!@#$%^&*_+-=|?", minLengths.symbols);

  // パスワードの文字をシャッフル
  password = shuffle(password);

  // パスワードを入力フィールドにセット
  inputPass.value = password;
}

// 文字列を指定された数だけ追加する関数
function generateCharacters(characters, count) {
  let result = '';
  for (let i = 0; i < count; i++) {
    let selected = Math.floor(Math.random() * characters.length);
    result += characters.substring(selected, selected + 1);
  }
  return result;
}

// 文字列をシャッフルする関数
function shuffle(str) {
  let array = str.split('');
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array.join('');
}