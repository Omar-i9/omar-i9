(function (window) {
  'use strict';
  const data = window.Omarr = window.Omarr || {};
  data.data = data.data || {};
  const iconRoot = './assets/icons/gaming';

  data.data.gamingIdentifiers = [
    { id: 'steam-friend', name: 'Steam Friend Code', value: '1586913441', icon: `${iconRoot}/steam.svg` },
    { id: 'epic', name: 'Epic Games', value: 'Omar-G4', icon: `${iconRoot}/epicgames.svg`, invert: true },
    { id: 'ubisoft', name: 'Ubisoft', value: 'Omar-G4', icon: `${iconRoot}/ubisoft.svg`, invert: true },
    { id: 'ea', name: 'EA', value: 'gdmi3', icon: `${iconRoot}/ea.svg` },
    { id: 'playstation', name: 'PlayStation', value: 'omar-gdmi', icon: `${iconRoot}/Playstation.svg` },
    { id: 'tlauncher', name: 'TLauncher', value: 'Omar_GDMi3', icon: `${iconRoot}/tlauncher.svg` }
  ];
})(window);
