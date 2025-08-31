
    (function() {
      var cdnOrigin = "https://cdn.shopify.com";
      var scripts = ["https://cdn.shopify.com/shopifycloud/checkout-web/assets/c1/polyfills.i4n1wfLs.js","https://cdn.shopify.com/shopifycloud/checkout-web/assets/c1/app.CLXFaLvT.js","https://cdn.shopify.com/shopifycloud/checkout-web/assets/c1/en.BdAkr94o.js","https://cdn.shopify.com/shopifycloud/checkout-web/assets/c1/page-OnePage.CUj3VaFj.js","https://cdn.shopify.com/shopifycloud/checkout-web/assets/c1/DeliveryMethodSelectorSection.DrXyqmGU.js","https://cdn.shopify.com/shopifycloud/checkout-web/assets/c1/useShopPayButtonClassName.CNchiq4J.js","https://cdn.shopify.com/shopifycloud/checkout-web/assets/c1/VaultedPayment.297xW8xH.js","https://cdn.shopify.com/shopifycloud/checkout-web/assets/c1/LocalizationExtensionField.C1-Jleqm.js","https://cdn.shopify.com/shopifycloud/checkout-web/assets/c1/ShopPayOptInDisclaimer.DO3YjBO9.js","https://cdn.shopify.com/shopifycloud/checkout-web/assets/c1/ShipmentBreakdown.H0shrSKw.js","https://cdn.shopify.com/shopifycloud/checkout-web/assets/c1/MerchandiseModal.DoHuAI2Y.js","https://cdn.shopify.com/shopifycloud/checkout-web/assets/c1/StackedMerchandisePreview.BP8uT7MP.js","https://cdn.shopify.com/shopifycloud/checkout-web/assets/c1/PayButtonSection.p5Tt7Jmc.js","https://cdn.shopify.com/shopifycloud/checkout-web/assets/c1/component-ShopPayVerificationSwitch.C_BtNI_-.js","https://cdn.shopify.com/shopifycloud/checkout-web/assets/c1/useSubscribeMessenger.Jx__lYyZ.js","https://cdn.shopify.com/shopifycloud/checkout-web/assets/c1/index.ClqFaW1g.js"];
      var styles = ["https://cdn.shopify.com/shopifycloud/checkout-web/assets/c1/assets/app.D069vn9p.css","https://cdn.shopify.com/shopifycloud/checkout-web/assets/c1/assets/OnePage.PMX4OSBO.css","https://cdn.shopify.com/shopifycloud/checkout-web/assets/c1/assets/DeliveryMethodSelectorSection.BvrdqG-K.css","https://cdn.shopify.com/shopifycloud/checkout-web/assets/c1/assets/useShopPayButtonClassName.Dvkv4byz.css","https://cdn.shopify.com/shopifycloud/checkout-web/assets/c1/assets/VaultedPayment.OxMVm7u-.css","https://cdn.shopify.com/shopifycloud/checkout-web/assets/c1/assets/StackedMerchandisePreview.CKAakmU8.css","https://cdn.shopify.com/shopifycloud/checkout-web/assets/c1/assets/ShopPayVerificationSwitch.DW7NMDXG.css"];
      var fontPreconnectUrls = ["https://fonts.shopifycdn.com"];
      var fontPrefetchUrls = ["https://fonts.shopifycdn.com/aleo/aleo_n4.136670fa4cfe14df9f97954729b65c53d88b12be.woff2?h1=cGVocmluLmNvbQ&hmac=89b3074d0a975a22fe428436638fc5c999785bebae3bbcec9bf387418af0a286","https://fonts.shopifycdn.com/aleo/aleo_n7.bb6a195ae8203890c5b6ffd628bee17104cc686d.woff2?h1=cGVocmluLmNvbQ&hmac=8de8be00b4342dc0dab469bf72366e87da7a0bbbb9d24b64ed87e43764174c35"];
      var imgPrefetchUrls = ["https://cdn.shopify.com/s/files/1/0644/0481/6042/files/IMG_20250326_211833_051-removebg-preview_7a977942-6503-488b-b479-36c6df9e7306_x320.png?v=1743085320","https://cdn.shopify.com/s/files/1/0644/0481/6042/files/Flux_Dev_i_want_a_background_image_for_my_clothing_website_foo_1_2000x.jpg?v=1743620644"];

      function preconnect(url, callback) {
        var link = document.createElement('link');
        link.rel = 'dns-prefetch preconnect';
        link.href = url;
        link.crossOrigin = '';
        link.onload = link.onerror = callback;
        document.head.appendChild(link);
      }

      function preconnectAssets() {
        var resources = [cdnOrigin].concat(fontPreconnectUrls);
        var index = 0;
        (function next() {
          var res = resources[index++];
          if (res) preconnect(res, next);
        })();
      }

      function prefetch(url, as, callback) {
        var link = document.createElement('link');
        if (link.relList.supports('prefetch')) {
          link.rel = 'prefetch';
          link.fetchPriority = 'low';
          link.as = as;
          if (as === 'font') link.type = 'font/woff2';
          link.href = url;
          link.crossOrigin = '';
          link.onload = link.onerror = callback;
          document.head.appendChild(link);
        } else {
          var xhr = new XMLHttpRequest();
          xhr.open('GET', url, true);
          xhr.onloadend = callback;
          xhr.send();
        }
      }

      function prefetchAssets() {
        var resources = [].concat(
          scripts.map(function(url) { return [url, 'script']; }),
          styles.map(function(url) { return [url, 'style']; }),
          fontPrefetchUrls.map(function(url) { return [url, 'font']; }),
          imgPrefetchUrls.map(function(url) { return [url, 'image']; })
        );
        var index = 0;
        function run() {
          var res = resources[index++];
          if (res) prefetch(res[0], res[1], next);
        }
        var next = (self.requestIdleCallback || setTimeout).bind(self, run);
        next();
      }

      function onLoaded() {
        try {
          if (parseFloat(navigator.connection.effectiveType) > 2 && !navigator.connection.saveData) {
            preconnectAssets();
            prefetchAssets();
          }
        } catch (e) {}
      }

      if (document.readyState === 'complete') {
        onLoaded();
      } else {
        addEventListener('load', onLoaded);
      }
    })();
  