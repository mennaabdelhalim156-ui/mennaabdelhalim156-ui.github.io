/* حلويات الأصيل — بيانات المنتجات وسلوك الصفحة */
(function () {
  "use strict";

  var PHONE = "201105462626";

  var PRODUCTS = [
    {
      id: "kunafa",
      name: "كنافة بالشربات",
      cat: "شرقي",
      price: 180,
      unit: "كيلو",
      img: "images/kunafa.jpg",
      desc: "كنافة ناعمة محمّرة بالسمنة، محشية قشطة أو مكسرات، ومغموسة في شربات خفيف على النار.",
      facts: ["تُعمل طازة كل يوم الساعة ٩ ص", "تتقدّم سخنة أو بدرجة حرارة الغرفة", "أقل كمية نص كيلو"],
      tag: "الأكثر طلباً"
    },
    {
      id: "basbousa",
      name: "بسبوسة باللوز",
      cat: "شرقي",
      price: 120,
      unit: "كيلو",
      img: "images/basbousa.jpg",
      desc: "بسبوسة سميد بالشربات، مدهونة بالسمنة البلدي ومغطاة باللوز المحمّص.",
      facts: ["بتفضل طازة ٣ أيام في علبة مقفولة", "متاحة بالكيلو أو بالعلبة", "بدون ألوان صناعية"],
      tag: ""
    },
    {
      id: "omaly",
      name: "أم علي",
      cat: "شرقي",
      price: 90,
      unit: "طبق",
      img: "images/omaly.jpg",
      desc: "أم علي بالمكسرات واللبن، متحمّرة في طاجن فخار وبتتقدّم سخنة على طول.",
      facts: ["طبق يكفي ٣ أشخاص", "تتحضّر عند الطلب في ٢٠ دقيقة", "متاحة بأطباق كبيرة للمناسبات"],
      tag: "تتقدّم سخنة"
    },
    {
      id: "rozbelaban",
      name: "رز بلبن",
      cat: "شرقي",
      price: 100,
      unit: "كيلو",
      img: "images/rozbelaban.jpg",
      desc: "رز بلبن كريمي بالقشطة، بيتقدّم بارد مع فواكه موسمية أو مكسرات.",
      facts: ["يتقدّم بارد", "أقل كمية نص كيلو", "متاح في علب صغيرة للضيافة"],
      tag: ""
    },
    {
      id: "baklava",
      name: "بقلاوة بالفستق",
      cat: "شرقي",
      price: 320,
      unit: "كيلو",
      img: "images/baklava.jpg",
      desc: "بقلاوة طبقات رقيقة بالسمنة، محشية فستق حلبي ومغموسة في شربات مركّز.",
      facts: ["فستق حلبي طبيعي", "تُحضّر في صواني كبيرة للطلب المسبق", "أفضل طلب قبل يوم للمناسبات"],
      tag: "مناسبات"
    },
    {
      id: "maamoul",
      name: "معمول بالتمر",
      cat: "معمول",
      price: 260,
      unit: "كيلو",
      img: "images/maamoul.jpg",
      desc: "معمول سميد بالتمر أو بالمكسرات، مرشوش سكر بودرة وبيتعمل على الحجر.",
      facts: ["متاح بالتمر أو بالجوز", "يتفضل طازة أسبوع في علبة مقفولة", "مناسب للأعياد والهدايا"],
      tag: ""
    },
    {
      id: "ghraybeh",
      name: "غريبة",
      cat: "معمول",
      price: 200,
      unit: "كيلو",
      img: "images/ghraybeh.jpg",
      desc: "غريبة سادة بتدوب في البق، بالسمنة البلدي والسكر البودرة، من غير أي إضافات.",
      facts: ["علبة ٥٠٠ جرام أو كيلو", "بتفضل مقرمشة أسبوع", "بتتقدّم مع الشاي أو القهوة"],
      tag: ""
    },
    {
      id: "brownie",
      name: "براوني شوكولاتة",
      cat: "غربي",
      price: 300,
      unit: "كيلو",
      img: "images/brownie.jpg",
      desc: "براوني شوكولاتة داكنة، طري من جوه ومقرمش من بره، بقطع شوكولاتة سايحة.",
      facts: ["شوكولاتة داكنة ٧٠٪", "يتقدّم مع الآيس كريم", "متاح بالقطعة أو بالكيلو"],
      tag: "جديد"
    },
    {
      id: "turta",
      name: "تورتة شوكولاتة",
      cat: "غربي",
      price: 450,
      unit: "تورتة",
      img: "images/turta.jpg",
      desc: "تورتة شوكولاتة بطبقات كيك وكريمة، بتتزيّن عند الطلب حسب المناسبة.",
      facts: ["تكفي ٨ لـ ١٠ أشخاص", "تحتاج طلب قبلها بيوم", "بنكتب الاسم على التورتة"],
      tag: "بتتطلب مسبقاً"
    }
  ];

  var AR_DIGITS = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  function ar(n) {
    return String(n).replace(/[0-9]/g, function (d) { return AR_DIGITS[+d]; });
  }

  var grid = document.getElementById("products-grid");
  var filters = document.getElementById("filters");
  var modal = document.getElementById("modal");
  var modalImg = document.getElementById("modal-img");
  var modalCat = document.getElementById("modal-cat");
  var modalTitle = document.getElementById("modal-title");
  var modalDesc = document.getElementById("modal-desc");
  var modalFacts = document.getElementById("modal-facts");
  var modalPrice = document.getElementById("modal-price");
  var modalWa = document.getElementById("modal-wa");
  var qtyValue = document.getElementById("qty-value");
  var current = null;
  var qty = 1;

  function render(filter) {
    var list = PRODUCTS.filter(function (p) {
      return !filter || filter === "الكل" || p.cat === filter;
    });
    grid.innerHTML = list.map(function (p) {
      return '' +
        '<button class="product" type="button" data-id="' + p.id + '" aria-label="تفاصيل ' + p.name + '">' +
          '<span class="product__media"><img src="' + p.img + '" alt="' + p.name + '" loading="lazy" width="900" height="600"></span>' +
          '<span class="product__body">' +
            '<span class="product__top"><span class="product__name">' + p.name + '</span>' +
              '<span class="product__price">' + ar(p.price) + ' <small>ج.م / ' + p.unit + '</small></span></span>' +
            '<span class="product__desc">' + p.desc + '</span>' +
            (p.tag ? '<span class="product__tag">' + p.tag + '</span>' : '') +
          '</span>' +
        '</button>';
    }).join("");
  }

  function openProduct(id) {
    var p = PRODUCTS.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    current = p;
    qty = 1;
    qtyValue.textContent = ar(qty);
    modalImg.src = p.img;
    modalImg.alt = p.name;
    modalCat.textContent = p.cat;
    modalTitle.textContent = p.name;
    modalDesc.textContent = p.desc;
    modalFacts.innerHTML = p.facts.map(function (f) { return "<li>" + f + "</li>"; }).join("");
    modalPrice.innerHTML = ar(p.price * qty) + " <small>ج.م</small>";
    updateWa();
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function updateWa() {
    if (!current) return;
    var total = current.price * qty;
    var msg = "أهلاً، عايز أطلب من حلويات الأصيل: " + current.name +
              " — الكمية: " + qty + " " + current.unit +
              " — الإجمالي: " + total + " جنيه";
    modalWa.href = "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(msg);
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  grid.addEventListener("click", function (e) {
    var card = e.target.closest(".product");
    if (card) openProduct(card.getAttribute("data-id"));
  });

  filters.addEventListener("click", function (e) {
    var btn = e.target.closest(".filter");
    if (!btn) return;
    Array.prototype.forEach.call(filters.querySelectorAll(".filter"), function (b) {
      b.classList.remove("is-active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("is-active");
    btn.setAttribute("aria-selected", "true");
    render(btn.getAttribute("data-filter"));
  });

  document.querySelectorAll(".cat").forEach(function (c) {
    c.addEventListener("click", function () {
      var cat = c.getAttribute("data-cat");
      var target = filters.querySelector('.filter[data-filter="' + cat + '"]');
      if (!target) return;
      target.click();
    });
  });

  modal.addEventListener("click", function (e) {
    if (e.target.hasAttribute("data-close")) closeModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  document.getElementById("qty-plus").addEventListener("click", function () {
    qty = Math.min(qty + 1, 20);
    qtyValue.textContent = ar(qty);
    modalPrice.innerHTML = ar(current.price * qty) + " <small>ج.م</small>";
    updateWa();
  });
  document.getElementById("qty-minus").addEventListener("click", function () {
    qty = Math.max(qty - 1, 1);
    qtyValue.textContent = ar(qty);
    modalPrice.innerHTML = ar(current.price * qty) + " <small>ج.م</small>";
    updateWa();
  });

  render("الكل");
})();
