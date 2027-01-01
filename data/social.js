/* Compatibility registry for the social data modules. */
(function (window) {
  'use strict';
  const data = window.Omarr = window.Omarr || {};
  data.data = data.data || {};
  data.data.social = data.data.social || {
    links: data.data.socialLinks || [],
    gamingIdentifiers: data.data.gamingIdentifiers || [],
    footer: data.data.footerSocials || []
  };
})(window);
