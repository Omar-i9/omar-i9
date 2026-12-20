# Testing

This is a static GitHub Pages site built with native HTML, CSS, and JavaScript modules. It has no dependency installation or bundling step.

## Automated checks

Run these commands from the project root:

```bash
node scripts/check-syntax.js
node --experimental-default-type=module --test tests/*.test.js
```

The tests cover the site's local icon assets, portfolio sections, language copy, TAAMEN project presentation, public metadata, and the absence of internal TAAMEN infrastructure details from visitor-facing content.

## Browser checks

- Open the home page and `projects/taamen.html` from a local static server or the published Pages URL.
- Confirm the Aurora background, TAAMEN brand image, CSS, and JavaScript modules load without failed requests.
- Test Arabic/English switching on both pages, including the TAAMEN page title and description metadata.
- Verify the TAAMEN live-site link and the in-page feature link.
- Test all social links, Discord copy-only behaviour, and six gaming ID copy actions.
- Test the share dialog and copy fallback.
- Check the profile interaction with a mouse and reduced-motion mode.
- Check widths of 320px, 390px, 768px, and desktop.
