/* Social data registry. Load social-links.js, gaming-identifiers.js,
   and footer-socials.js before this file. */
(function (window) {
  'use strict';
  const data = window.Omarr = window.Omarr || {};
  data.data = data.data || {};
  data.data.social = {
    links: data.data.socialLinks || [],
    gamingIdentifiers: data.data.gamingIdentifiers || [],
    footer: data.data.footerSocials || []
  };
})(window);
