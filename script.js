$(document).ready(function () {
  
  // 1. KISIM: Çiçeklerin yüklenmesi (Senin main.js kodun)
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");
    clearTimeout(c);
  }, 1000);

  // 2. KISIM: ZAMANLAYICI (8 Saniye sonra sahne değişir)
  // Süreyi değiştirmek istersen buradaki 8000 (8 saniye) değerini artırıp azaltabilirsin.
  setTimeout(function() {
    
    // Çiçekleri aşağı gönder
    $("#cicek-sahnesi").addClass("cicek-gitti");
    
    // Arka plan rengini karanlıktan lila/pembeye yumuşakça geçir
    $("body").addClass("mektup-vakti");
    
    // Mektubu yukarıdan aşağıya indir
    $("#mektup-sahnesi").addClass("mektup-geldi");

  }, 8000);

  // 3. KISIM: Mektup Butonları (Senin love letter 2.js kodun)
  var envelope = $("#envelope");
  var btn_open = $("#open");
  var btn_reset = $("#reset");

  // Zarfın kendisine tıklandığında da açılır
  envelope.click(function () {
    open();
  });
  
  // Aç butonuna tıklandığında
  btn_open.click(function () {
    open();
  });
  
  // Kapat butonuna tıklandığında
  btn_reset.click(function () {
    close();
  });

  function open() {
    envelope.addClass("open").removeClass("close");
  }
  function close() {
    envelope.addClass("close").removeClass("open");
  }

});