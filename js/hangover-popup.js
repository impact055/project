// 해장 방법 팝업 (기존 파일 수정 없이 이 파일 하나로 동작)
// 사용법: index.html의 </body> 바로 위에 아래 한 줄만 추가
// <script src="js/hangover-popup.js"></script>

(function () {
  // 사진은 images/hangover/ 폴더에 아래 파일명으로 저장하세요.
  var methods = [
    {
      title: "1. 물·이온음료 충분히 마시기",
      desc: "술을 마시면 몸에서 수분과 전해질이 많이 빠져나가요. 물이나 이온음료를 천천히 자주 마셔 주세요.",
      img: "images/hangover/water.jpg",
    },
    {
      title: "2. 꿀물 마시기",
      desc: "꿀의 과당이 알코올 분해를 도와주고 떨어진 혈당을 올려 줘요. 따뜻한 물에 꿀을 풀어 마시면 속도 편해요.",
      img: "images/hangover/honey.jpg",
    },
    {
      title: "3. 북엇국·콩나물국 먹기",
      desc: "북어와 콩나물에는 아미노산이 풍부해서 숙취 해소에 좋다고 알려져 있어요. 따뜻한 국물은 속을 달래 줘요.",
      img: "images/hangover/soup.jpg",
    },
    {
      title: "4. 바나나 먹기",
      desc: "바나나는 부족해진 칼륨을 보충해 주고 먹기도 부담 없어요. 속이 쓰릴 때 가볍게 먹기 좋아요.",
      img: "images/hangover/banana.jpg",
    },
    {
      title: "5. 충분히 쉬고 자기",
      desc: "알코올을 분해하는 건 결국 시간이에요. 푹 자고 쉬는 게 가장 확실한 해장법이에요. 해장술은 피하세요!",
      img: "images/hangover/sleep.jpg",
    },
  ];

  // 스타일 주입 (기존 css와 충돌 방지를 위해 hv- 접두어 사용)
  var style = document.createElement("style");
  style.textContent =
    ".hv-btn{position:fixed;right:20px;bottom:20px;z-index:9998;padding:12px 18px;border:0;border-radius:999px;background:#e8590c;color:#fff;font-size:15px;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.25)}" +
    ".hv-overlay{display:none;position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.55);align-items:center;justify-content:center;padding:16px}" +
    ".hv-overlay.hv-open{display:flex}" +
    ".hv-modal{background:#fff;color:#222;border-radius:14px;max-width:560px;width:100%;max-height:85vh;overflow-y:auto;padding:20px;position:relative}" +
    ".hv-modal h2{margin:0 0 14px;font-size:20px}" +
    ".hv-close{position:absolute;top:10px;right:14px;border:0;background:none;font-size:26px;cursor:pointer;color:#555}" +
    ".hv-item{display:flex;gap:12px;margin-bottom:16px;align-items:flex-start}" +
    ".hv-item img{width:110px;height:110px;object-fit:cover;border-radius:10px;flex-shrink:0;background:#eee}" +
    ".hv-item h3{margin:0 0 4px;font-size:16px}" +
    ".hv-item p{margin:0;font-size:14px;line-height:1.5}" +
    "@media(max-width:480px){.hv-item{flex-direction:column}.hv-item img{width:100%;height:160px}}";
  document.head.appendChild(style);

  // 버튼 + 팝업 생성
  var btn = document.createElement("button");
  btn.className = "hv-btn";
  btn.type = "button";
  btn.textContent = "🍲 해장 방법 보기";

  var overlay = document.createElement("div");
  overlay.className = "hv-overlay";

  var modal = document.createElement("div");
  modal.className = "hv-modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");

  var close = document.createElement("button");
  close.className = "hv-close";
  close.type = "button";
  close.setAttribute("aria-label", "닫기");
  close.textContent = "×";

  var heading = document.createElement("h2");
  heading.textContent = "해장 방법 5가지";

  modal.appendChild(close);
  modal.appendChild(heading);

  methods.forEach(function (m) {
    var item = document.createElement("div");
    item.className = "hv-item";

    var img = document.createElement("img");
    img.src = m.img;
    img.alt = m.title;
    img.onerror = function () { img.style.display = "none"; }; // 사진이 없으면 숨김

    var text = document.createElement("div");
    var h3 = document.createElement("h3");
    h3.textContent = m.title;
    var p = document.createElement("p");
    p.textContent = m.desc;
    text.appendChild(h3);
    text.appendChild(p);

    item.appendChild(img);
    item.appendChild(text);
    modal.appendChild(item);
  });

  overlay.appendChild(modal);

  function openPopup() { overlay.classList.add("hv-open"); }
  function closePopup() { overlay.classList.remove("hv-open"); }

  btn.addEventListener("click", openPopup);
  close.addEventListener("click", closePopup);
  overlay.addEventListener("click", function (e) {
    if (e.target === overlay) closePopup();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closePopup();
  });

  document.body.appendChild(btn);
  document.body.appendChild(overlay);
})();
