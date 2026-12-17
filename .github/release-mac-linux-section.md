### Mac (test build)

| Your Mac | Download |
|---|---|
| Apple Silicon (M1 or newer) | `songnhac-<version>-arm64.dmg` |
| Intel | `songnhac-<version>-x64.dmg` |

1. Open the `.dmg` and drag **Sóng Nhạc** to **Applications**.
2. The app isn't signed by Apple yet, so run this once in Terminal:
   ```
   xattr -cr /Applications/songnhac.app
   ```
<!--unsigned-->

> [!WARNING]
> Spotify doesn't play in the Mac build yet. It still needs the castLabs VMP signature.
<!--/unsigned-->

### Linux (test build)

| Distribution | Download |
|---|---|
| Ubuntu / Debian / Mint | `songnhac_<version>_amd64.deb` |
| Other Linux (x64) | `songnhac-<version>-x86_64.AppImage` |

- **.deb:** install it with
  ```
  sudo apt install ./songnhac_<version>_amd64.deb
  ```
- **AppImage:** make it executable and run it. On Ubuntu 24.04 or newer it may need `--no-sandbox`:
  ```
  chmod +x songnhac-<version>-x86_64.AppImage
  ./songnhac-<version>-x86_64.AppImage --no-sandbox
  ```

### What differs on Mac and Linux

Both have the Windows version's features. A few things work a little differently:

- **Updates:** Sóng Nhạc tells you about a new version and installs it when you agree. The `.deb` asks for your password.
- **Lower music while someone talks:** on Mac it needs macOS 14.4 or newer, which asks for permission the first time. On Linux it needs `pulseaudio-utils`.
- **Copied music links:** on Mac this is off until you turn it on in Settings > Links.
- **Player buttons:** right-click the Sóng Nhạc icon in the Dock (Mac) or the taskbar (Linux), instead of the buttons under the Windows taskbar preview.
- **Global hotkeys:** on Linux with Wayland, the desktop may keep them from working in other apps.
