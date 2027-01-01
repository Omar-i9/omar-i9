/* Project registry. Load each project's data file before this module. */
(function (window) {
  'use strict';
  const app = window.Omarr = window.Omarr || {};
  app.data = app.data || {};
  const projects = app.data.projects = app.data.projects || {};

  // To add a project: create a new data file, load it in index.html, then add it here.
  app.data.projectList = [projects.taamen, projects.projectTwo].filter(Boolean);
})(window);
