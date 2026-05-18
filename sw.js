/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-54d0af47'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();

  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "404.html",
    "revision": "61239c2299544e3ee94ea39ac7c3dad6"
  }, {
    "url": "assets/AuthSuccess-145whOTV.css",
    "revision": null
  }, {
    "url": "assets/AuthSuccess-3jbpc9Wh.js",
    "revision": null
  }, {
    "url": "assets/AuthSuccess-legacy-CSsJ3nmE.js",
    "revision": null
  }, {
    "url": "assets/BaseModal-CEJypgIT.js",
    "revision": null
  }, {
    "url": "assets/BaseModal-DVy2MU2K.css",
    "revision": null
  }, {
    "url": "assets/BaseModal-legacy-C9ZHtLwP.js",
    "revision": null
  }, {
    "url": "assets/ContactsPage-C-PxLzlM.css",
    "revision": null
  }, {
    "url": "assets/ContactsPage-De3CsBRx.js",
    "revision": null
  }, {
    "url": "assets/ContactsPage-legacy-ts7zZerE.js",
    "revision": null
  }, {
    "url": "assets/index-ArVbcjU1.css",
    "revision": null
  }, {
    "url": "assets/index-BkCA9SFc.js",
    "revision": null
  }, {
    "url": "assets/index-legacy-UTbVs1qV.js",
    "revision": null
  }, {
    "url": "assets/Links-B-GB2SRJ.css",
    "revision": null
  }, {
    "url": "assets/Links-BOb3Rt1-.js",
    "revision": null
  }, {
    "url": "assets/Links-legacy-CmSDY8oS.js",
    "revision": null
  }, {
    "url": "assets/Login-BKbTxJSW.js",
    "revision": null
  }, {
    "url": "assets/Login-C2U02VFO.css",
    "revision": null
  }, {
    "url": "assets/Login-legacy-DUIeQJnA.js",
    "revision": null
  }, {
    "url": "assets/MovieInfo-CRYcUie-.js",
    "revision": null
  }, {
    "url": "assets/MovieInfo-D_hSGZml.css",
    "revision": null
  }, {
    "url": "assets/MovieInfo-legacy-CLGjv6f1.js",
    "revision": null
  }, {
    "url": "assets/MovieList-BakhaWqQ.css",
    "revision": null
  }, {
    "url": "assets/MovieList-legacy-h_UiXCgv.js",
    "revision": null
  }, {
    "url": "assets/MovieList-y0QJY2Mq.js",
    "revision": null
  }, {
    "url": "assets/MovieSearch-DOOkQCVU.js",
    "revision": null
  }, {
    "url": "assets/MovieSearch-legacy-CYA9HJPN.js",
    "revision": null
  }, {
    "url": "assets/MovieSearch-P55iBr1L.css",
    "revision": null
  }, {
    "url": "assets/NotFound-BsXu1fEE.js",
    "revision": null
  }, {
    "url": "assets/NotFound-BxDFo1XH.css",
    "revision": null
  }, {
    "url": "assets/NotFound-legacy-SsQdVIN8.js",
    "revision": null
  }, {
    "url": "assets/polyfills-legacy-B1Umjpd9.js",
    "revision": null
  }, {
    "url": "assets/SettingsModal-D8fFFIai.css",
    "revision": null
  }, {
    "url": "assets/SettingsModal-DWbXEbwy.js",
    "revision": null
  }, {
    "url": "assets/SettingsModal-legacy-DLNaVfgP.js",
    "revision": null
  }, {
    "url": "assets/ToastMessage-0cjPf-ln.js",
    "revision": null
  }, {
    "url": "assets/ToastMessage-DTx89OhA.css",
    "revision": null
  }, {
    "url": "assets/ToastMessage-legacy-DDltAudx.js",
    "revision": null
  }, {
    "url": "assets/TopMovies-C0V1VQaQ.js",
    "revision": null
  }, {
    "url": "assets/TopMovies-DcxQw2OR.css",
    "revision": null
  }, {
    "url": "assets/TopMovies-legacy-Da2HTqld.js",
    "revision": null
  }, {
    "url": "assets/trailer-BGAHCmyf.css",
    "revision": null
  }, {
    "url": "assets/trailer-BWxQlYmf.js",
    "revision": null
  }, {
    "url": "assets/trailer-legacy-DvhSzAjJ.js",
    "revision": null
  }, {
    "url": "assets/User-BOzQ-OGG.js",
    "revision": null
  }, {
    "url": "assets/User-legacy-Cd-AWnZD.js",
    "revision": null
  }, {
    "url": "assets/User-ozNX1zXj.css",
    "revision": null
  }, {
    "url": "assets/UserLists-A6peVUSF.css",
    "revision": null
  }, {
    "url": "assets/UserLists-CswJYbFI.js",
    "revision": null
  }, {
    "url": "assets/UserLists-legacy-Dk3iTdtN.js",
    "revision": null
  }, {
    "url": "assets/workbox-window.prod.es5-BcHY9SQU.js",
    "revision": null
  }, {
    "url": "assets/workbox-window.prod.es5-legacy-BUhN0IaF.js",
    "revision": null
  }, {
    "url": "index.html",
    "revision": "7a27e1727d0d841fe5519147f6d0087a"
  }, {
    "url": "favicon.ico",
    "revision": "99747a499b91d79eae0a19542edc2c54"
  }, {
    "url": "icons/icon-128x128.png",
    "revision": "3989a2c46acbd4b24b8d71f89485c7a3"
  }, {
    "url": "icons/icon-144x144.png",
    "revision": "9795a599cfb5895afd8b46ced193e20e"
  }, {
    "url": "icons/icon-152x152.png",
    "revision": "8266014dac072e1787801ad578d2beb6"
  }, {
    "url": "icons/icon-192x192.png",
    "revision": "7412b763dd6244b05b11397906e31d81"
  }, {
    "url": "icons/icon-384x384.png",
    "revision": "5644834337f8c0b09d96831fbba3e6b6"
  }, {
    "url": "icons/icon-512x512.png",
    "revision": "ce1e235799d82688daeb2b5a20b5adcd"
  }, {
    "url": "icons/icon-72x72.png",
    "revision": "a84bc1c61ed3e886eb391bc9230f8cc3"
  }, {
    "url": "icons/icon-96x96.png",
    "revision": "6c226e685b64e3d06c645bfe11de5ade"
  }, {
    "url": "manifest.webmanifest",
    "revision": "f6ae6dd69238eab64949388c40ac4dae"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html")));

}));
