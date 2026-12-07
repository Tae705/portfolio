/* 화면 캡처 크게 보기.
   캡처(.shot a)를 누르면 새 페이지로 넘어가지 않고 같은 화면 위에 크게 띄운다.
   닫기: 오른쪽 위 X 버튼, 키보드 Esc, 사진 바깥의 어두운 곳 누르기.
   스크립트가 안 도는 환경에서는 예전처럼 그림 파일로 이동한다 (링크를 그대로 둠). */
(function () {
  var dialog = document.createElement('dialog');
  dialog.className = 'zoom';
  dialog.setAttribute('aria-label', '화면 캡처 크게 보기');
  dialog.innerHTML =
    '<button type="button" class="zoom__close" aria-label="닫기">' +
      '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>' +
    '</button>' +
    '<figure class="zoom__body"><img class="zoom__img" alt=""><figcaption class="zoom__cap"></figcaption></figure>';
  document.body.appendChild(dialog);

  var img = dialog.querySelector('.zoom__img');
  var cap = dialog.querySelector('.zoom__cap');
  var closeBtn = dialog.querySelector('.zoom__close');

  function open(link) {
    var thumb = link.querySelector('img');
    var caption = link.parentNode.querySelector('figcaption');
    img.src = link.getAttribute('href');
    img.alt = thumb ? thumb.alt : '';
    cap.innerHTML = caption ? caption.innerHTML : '';
    cap.hidden = !caption;
    document.documentElement.classList.add('is-zoomed');   // 뒤 화면이 같이 스크롤되지 않게
    dialog.showModal();                                     // Esc 로 닫히는 것은 브라우저가 해 준다
    closeBtn.focus();
  }

  function close() { dialog.close(); }

  dialog.addEventListener('close', function () {
    document.documentElement.classList.remove('is-zoomed');
    img.removeAttribute('src');
  });
  closeBtn.addEventListener('click', close);
  // 사진과 설명이 아닌 곳(어두운 바탕)을 누르면 닫는다
  dialog.addEventListener('click', function (e) {
    if (e.target === dialog || e.target.classList.contains('zoom__body')) close();
  });

  var links = document.querySelectorAll('.shot a');
  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener('click', function (e) {
      if (typeof dialog.showModal !== 'function') return;  // 아주 오래된 브라우저는 예전처럼 그림 파일로
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;  // 새 탭으로 열기는 막지 않는다
      e.preventDefault();
      open(this);
    });
  }
})();
