# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [3.0.4] - 2026-12-19

### Fixed

- Profile icon appearing late and briefly showing its alt text on page load. It now reuses the native avatar URL and stays hidden until loaded.

## [3.0.3] - 2026-12-16

### Removed

- Chrome support. The extension is now Firefox-only and has been removed from the Chrome Web Store.

### Fixed

- Link not appearing on pages where the header logo uses `href="/"` instead of the absolute GitHub URL.
- Link not being restored or repositioned after GitHub re-renders the header.
- Possible infinite loop when both the avatar and fallback images fail to load.

### Changed

- Logo detection now tries multiple selectors, scoped to the header first.
- DOM observer is throttled with `requestAnimationFrame` and complemented by Turbo/PJAX navigation events.
- Content script now runs at `document_start`.
- Minimum Firefox version raised to 109, the first release with Manifest V3 support.

## [3.0.2] - 2026-09-10

### Changed

- Renamed the extension from "GitHub: My Profile Link" to "GH: My Profile Link" and updated the icon to remove references to the GitHub trademark, in response to a trademark complaint received via the Chrome Web Store.

## [3.0.1] - 2026-01-17

### Fixed

- Adjusted the extension to support both the updated GitHub interface and the previous one, ensuring compatibility for users who have not yet received the latest UI changes.

## [3.0.0] - 2026-01-14

### Changed

- Refactored the extension to adapt to changes in GitHub’s latest interface.
- Enhanced icon image quality.

## [2.2.0] - 2024-02-08

### Changed

- The code of the extension was modified to be compatible with Firefox as well.

## [2.1.0] - 2023-08-09

### Changed

- Updated the extension to include the user's profile image as the icon.

## [2.0.0] - 2023-06-28

### Changed

- Updated the extension to be compatible with the new interface of GitHub.

## [1.0.0] - 2023-05-19

### Added

- Initial release of GitHub: My Profile Link extension.
- Convenient link added to the existing navigation bar, providing direct access to the user's GitHub profile.
