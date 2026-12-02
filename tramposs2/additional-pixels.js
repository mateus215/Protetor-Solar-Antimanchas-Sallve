(function (window, document) {
  "use strict";

  var facebookPixelIds = Array.isArray(window.FACEBOOK_PIXEL_IDS)
    ? window.FACEBOOK_PIXEL_IDS
    : [
        "1270455269488315",
        "1617084989788588",
      ];

  var guardKey = "__additionalPixels_" + facebookPixelIds.join("_");

  if (window[guardKey]) {
    return;
  }
  window[guardKey] = true;

  function ensureFacebookPixel(callback) {
    if (typeof window.fbq === "function") {
      callback();
      return;
    }

    !function(f,b,e,v,n,t,s){
      if(f.fbq)return;
      n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
      if(!f._fbq)f._fbq=n;
      n.push=n;
      n.loaded=!0;
      n.version="2.0";
      n.queue=[];
      t=b.createElement(e);
      t.async=!0;
      t.src=v;
      s=b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t,s);
    }(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");

    callback();
  }

  ensureFacebookPixel(function () {
    facebookPixelIds.forEach(function (id) {
      window.fbq("init", id);
      window.fbq("trackSingle", id, "PageView");
    });
  });

  // Dispara InitiateCheckout para os pixels do Facebook. Chamado
  // automaticamente ao clicar em qualquer link de checkout (ver abaixo) e
  // também disponível globalmente para páginas que navegam via JS
  // (window.location.href) em vez de um <a href>.
  var checkoutTracked = false;
  window.trackInitiateCheckout = function () {
    if (checkoutTracked) return;
    checkoutTracked = true;
    if (typeof window.fbq !== "function") return;
    facebookPixelIds.forEach(function (id) {
      window.fbq("trackSingle", id, "InitiateCheckout");
    });
  };

  document.addEventListener(
    "click",
    function (event) {
      var el = event.target;
      var link = el && el.closest && el.closest('a[href*="/checkout/"]');
      if (link) window.trackInitiateCheckout();
    },
    true
  );
})(window, document);
