# Changelog

All notable changes to this module are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this module uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.0.0]

Requires Companion 5.1 or later. Existing buttons keep working.

### Added

- Hostnames can be used as the address.

### Changed

- Moved to the current Companion module API.
- Disc Tray did nothing, and the Disc Drive action has the same commands. Buttons with Disc Tray use Disc Drive now.

### Fixed

- Random Mode, Fast Forward, Search and the Option Menu send the right commands. Existing buttons are updated.
- Track Searching offers Rewind and Fast Forward. It used to show the commands of the disc drive.
- Several actions on one button are sent one at a time. The player ignores commands that arrive while it is busy.
- Commands that the player refuses are shown in the log.

## [1.0.3]

- Last release for Companion 2.
