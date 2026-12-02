(function (window, document) {
  "use strict";

  var analyticsName = "ttq";
  window.TiktokAnalyticsObject = analyticsName;
  var ttq = window[analyticsName] = window[analyticsName] || [];

  if (!ttq.load) {
    ttq.methods = [
      "page", "track", "identify", "instances", "debug", "on", "off",
      "once", "ready", "alias", "group", "enableCookie", "disableCookie",
      "holdConsent", "revokeConsent", "grantConsent"
    ];
    ttq.setAndDefer = function (target, method) {
      target[method] = function () {
        target.push([method].concat(Array.prototype.slice.call(arguments, 0)));
      };
    };
    for (var i = 0; i < ttq.methods.length; i++) {
      ttq.setAndDefer(ttq, ttq.methods[i]);
    }
    ttq.instance = function (pixelId) {
      var instance = ttq._i[pixelId] || [];
      for (var j = 0; j < ttq.methods.length; j++) {
        ttq.setAndDefer(instance, ttq.methods[j]);
      }
      return instance;
    };
    ttq.load = function (pixelId, options) {
      var scriptUrl = "https://analytics.tiktok.com/i18n/pixel/events.js";
      ttq._i = ttq._i || {};
      ttq._i[pixelId] = [];
      ttq._i[pixelId]._u = scriptUrl;
      ttq._t = ttq._t || {};
      ttq._t[pixelId] = +new Date();
      ttq._o = ttq._o || {};
      ttq._o[pixelId] = options || {};

      var script = document.createElement("script");
      script.type = "text/javascript";
      script.async = true;
      script.src = scriptUrl + "?sdkid=" + pixelId + "&lib=" + analyticsName;
      var firstScript = document.getElementsByTagName("script")[0];
      firstScript.parentNode.insertBefore(script, firstScript);
    };
  }

  ttq.load("D75OQSRC77U0P1Q077EG");
  ttq.page();
  ttq.track("ViewContent");

  window.tikTokPixelId = "6a3b6f08d07e2db87132c675";
  var utmifyTikTokScript = document.createElement("script");
  utmifyTikTokScript.setAttribute("async", "");
  utmifyTikTokScript.setAttribute("defer", "");
  utmifyTikTokScript.setAttribute(
    "src",
    "https://cdn.utmify.com.br/scripts/pixel/pixel-tiktok.js"
  );
  document.head.appendChild(utmifyTikTokScript);
})(window, document);
