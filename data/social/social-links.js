(function (window) {
  'use strict';
  const data = window.Omarr = window.Omarr || {};
  data.data = data.data || {};
  const iconRoot = './assets/icons/social';

  data.data.socialLinks = [
    { id: 'instagram', name: 'Instagram', handle: 'omar.a.z3', url: 'https://www.instagram.com/omar.a.z3', icon: `${iconRoot}/instagram.svg` },
    { id: 'snapchat', name: 'Snapchat', handle: 'omar-gdmi', url: 'https://www.snapchat.com/add/omar-gdmi', icon: `${iconRoot}/snapchat.svg`, invert: true },
    { id: 'github', name: 'GitHub', handle: 'Omar-i9', url: 'https://github.com/Omar-i9', icon: `${iconRoot}/github.svg`, invert: true },
    { id: 'tiktok', name: 'TikTok', handle: 'gdmiiii', url: 'https://www.tiktok.com/@gdmiiii', icon: `${iconRoot}/tiktok.svg`, invert: true },
    { id: 'discord', name: 'Discord', handle: 'gdmi_3', copy: 'gdmi_3', icon: `${iconRoot}/discord.svg` },
    { id: 'facebook', name: 'Facebook', handle: '3mar.a.z3', url: 'https://www.facebook.com/3mar.a.z3', icon: `${iconRoot}/facebook.svg` },
    { id: 'chess', name: 'Chess.com', handle: 'omar-g4', url: 'https://www.chess.com/member/omar-g4', icon: `${iconRoot}/chessdotcom.svg` },
    { id: 'steam', name: 'Steam', handle: 'omar_gg33', url: 'https://steamcommunity.com/id/omar_gg33/', icon: `${iconRoot}/steam.svg` },
    { id: 'spotify', name: 'Spotify', handle: 'Omar', url: 'https://open.spotify.com/user/31zq4egkwu5qt6armgjuvey2tgga', icon: `${iconRoot}/spotify.svg` },
    { id: 'rockstar', name: 'Rockstar Games', handle: 'Omar-G4', url: 'https://socialclub.rockstargames.com/member/Omar-G4/games', icon: `${iconRoot}/rockstar-games.svg` },
    { id: 'linkedin', name: 'LinkedIn', handle: 'omar-abuzeineh', url: 'https://www.linkedin.com/in/omar-abuzeineh-235877439/', icon: `${iconRoot}/linkedin.svg` },
    { id: 'pinterest', name: 'Pinterest', handle: 'gdmi33', url: 'https://de.pinterest.com/omargdmi/', icon: `${iconRoot}/Pinterest.svg` }
  ];
})(window);
