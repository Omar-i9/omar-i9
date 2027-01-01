(function (window) {
  'use strict';
  const data = window.Omarr = window.Omarr || {};
  data.data = data.data || {};
  const links = data.data.socialLinks || [];
  data.data.footerSocials = ['instagram', 'snapchat', 'github']
    .map((id) => links.find((item) => item.id === id))
    .filter(Boolean);
})(window);
