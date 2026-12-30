{
// 이메일 주소 복사 (고객지원 · 계정 삭제)
for (const b of document.querySelectorAll('[data-copy]')) b.addEventListener('click', async () => {
  const old = b.textContent;
  try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = '복사했습니다'; }
  catch { b.textContent = '주소를 길게 눌러 복사하세요'; }
  setTimeout(() => (b.textContent = old), 2500);
});
}
