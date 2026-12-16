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

It has every feature of the Windows version. A few things work a little differently:

- **Updates:** Sóng Nhạc tells you about a new version and installs it when you agree. The `.deb` asks for your password.
- **Lower music while someone talks** needs `pulseaudio-utils`.
- **Player buttons:** right-click the Sóng Nhạc icon in the taskbar, instead of the buttons under the Windows taskbar preview.
- **Global hotkeys:** with Wayland, the desktop may keep them from working in other apps.
