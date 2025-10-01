function rot13(str) {
  return str.replace(/[a-zA-Z]/g, c => {
    const start = c <= 'Z' ? 65 : 97; 
    return String.fromCharCode((c.charCodeAt(0) - start + 13) % 26 + start);
  });
}

const inputText = document.getElementById('input-text');
const button = document.getElementById('cipher-btn');
const output = document.getElementById('output');

button.addEventListener('click', () => {
  const text = inputText.value.trim();
  if (!text) {
    output.textContent = '⚠️ Please enter some text!';
    return;
  }
  const result = rot13(text);
  output.textContent = result;
});
