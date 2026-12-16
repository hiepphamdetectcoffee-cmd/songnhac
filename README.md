# Sóng Nhạc

**Trình phát nhạc kiểu cổ điển cho máy tính**, hỗ trợ Spotify (miễn phí hoặc Premium), YouTube Music, SoundCloud, Pandora (Hoa Kỳ), radio Internet, TuneIn, máy chủ Plex hoặc Navidrome và các tệp nhạc trên máy. Có bản cho Windows, macOS và Linux.

Sóng Nhạc là bản fork của [Soranix](https://github.com/mixooo/Soranix) do mixooo và các cộng tác viên phát triển, theo giấy phép [MIT](LICENSE).

Ghép các cửa sổ theo ý muốn, chỉnh sửa danh sách phát, nghe nhạc kèm lời đồng bộ và hiệu ứng MilkDrop, lưu bài hát yêu thích từ nhiều dịch vụ, hiển thị bài đang nghe trên Discord và ghi lịch sử nghe vào Last.fm. Ứng dụng mặc định dùng tiếng Việt và vẫn hỗ trợ tiếng Anh, tiếng Thụy Điển, tiếng Mã Lai, tiếng Bồ Đào Nha (Brazil) và tiếng Nga.

[Cộng đồng Discord của dự án gốc](https://discord.gg/NGJ5wzVEd5) · [Báo lỗi cho Sóng Nhạc](../../issues)

![Sóng Nhạc với giao diện Cổ điển: trình phát, bộ chỉnh âm và danh sách phát ở bên trái, thư viện với tìm kiếm YouTube Music, Đang phát với bìa album và cửa sổ Visualizer](docs/screenshots/hero.png)

## Một trình phát, chín nguồn nhạc

<p align="center"><img src="docs/screenshots/services.png" alt="Chọn nguồn nhạc: Spotify, YouTube Music, SoundCloud, Navidrome, Plex, radio, Pandora hoặc nhạc trên máy" width="440"></p>

Chọn một dịch vụ khi Sóng Nhạc khởi động hoặc chuyển đổi bằng logo trên đầu phát. Mỗi cái có một màu riêng:

**Spotify** (xanh), Cao cấp hoặc miễn phí:

![Sóng Nhạc ở chế độ Spotify: trình phát, bộ chỉnh âm, danh sách phát, Bài hát đã thích trong thư viện, Đang phát và cửa sổ Visualizer](docs/screenshots/spotify.png)

**YouTube Music** (đỏ):

![Sóng Nhạc ở chế độ YouTube Music: các cửa sổ tương tự có màu đỏ, với tìm kiếm YouTube Music đang mở trong thư viện](docs/screenshots/youtube-music.png)

**SoundCloud** (màu cam):

![Sóng Nhạc ở chế độ SoundCloud: các cửa sổ tương tự có màu cam, với tìm kiếm SoundCloud đang mở trong thư viện](docs/screenshots/soundcloud.png)

**Radio** (xanh bạc hà): các đài trực tiếp từ khắp nơi trên thế giới. Không cần tài khoản.

![Sóng Nhạc ở chế độ Radio: các cửa sổ tương tự có màu xanh bạc hà, với các đài phát thanh được bình chọn hàng đầu trong thư viện và Radio Paradise đang phát](docs/screenshots/radio.png)

**Local player** (xanh nhạt): tệp nhạc của riêng bạn, có bìa và lời bài hát `.lrc`. Không đăng nhập, không có internet.

![Sóng Nhạc với tư cách là Trình phát cục bộ: Nhạc của tôi liệt kê các bài hát trong thư mục nhạc cùng với bìa của chúng và Đang phát hiển thị bìa và lời bài hát được đồng bộ hóa từ tệp .lrc](docs/screenshots/local-player.png)

**Navidrome** (tím): nhạc trên máy chủ Navidrome (hoặc bất kỳ Subsonic) nào của riêng bạn.

![Sóng Nhạc ở chế độ Navidrome: cùng một cửa sổ màu tím, với các bài hát được gắn dấu sao của máy chủ Navidrome trong thư viện và Đang phát với bìa và lời bài hát được đồng bộ hóa](docs/screenshots/navidrome.png)

**Plex** (cam và đen): nhạc trên Máy chủ phương tiện Plex của riêng bạn.

![Sóng Nhạc ở chế độ Plex: các cửa sổ tương tự màu vàng, trong đó Discover hiển thị bìa album từ máy chủ Plex và Now Playing với bìa và lời bài hát được đồng bộ hóa](docs/screenshots/plex.png)

**TuneIn** (màu xanh mòng két, mới): đài phát trực tiếp và podcast. Không cần tài khoản.

**Pandora** (màu xanh lam, mới, chỉ ở Hoa Kỳ): các trạm Pandora của bạn.

![Sóng Nhạc ở chế độ Pandora: các cửa sổ tương tự có màu xanh lam, với các đài được liệt kê trong thư viện và một trong số đó đang phát](docs/screenshots/pandora.png)

Danh sách phát hỗn hợp **: Các bài hát ** từ mọi dịch vụ trong một danh sách, mỗi bài hát có màu sắc của dịch vụ đó.

<p align="center"><img src="docs/screenshots/mixed-playlist.png" alt="The playlist window with eight songs, each in the color of a different service" width="600"></p>

**Giao diện cổ điển:** tải bất kỳ giao diện Winamp `.wsz` nào và mọi cửa sổ đều mặc nó (ở đây: Bento Classified, một trong những giao diện tích hợp sẵn).

![Sóng Nhạc mặc trang phục Bento Classified](docs/screenshots/skin.png)

**Ngôn ngữ:** Mặc định là tiếng Việt. Bạn cũng có thể chọn tiếng Anh, tiếng Thụy Điển, tiếng Mã Lai, tiếng Bồ Đào Nha (Brazil) hoặc tiếng Nga. Xem [cách thêm bản dịch](#languages-and-translations).

![Sóng Nhạc bằng tiếng Thụy Điển](docs/screenshots/swedish.png)

<sub>Spotify, Trình phát cục bộ, Navidrome, Plex, Pandora, danh sách phát hỗn hợp, giao diện và hình ảnh Thụy Điển hiển thị các bài hát demo được tạo sẵn.</sub>

> Dự án không chính thức, do người hâm mộ thực hiện. Không được thực hiện, xác nhận hoặc hỗ trợ bởi Spotify, YouTube, SoundCloud, Plex, Pandora, Navidrome, Radio Browser, TuneIn, Discord hoặc Last.fm. "Spotify" là nhãn hiệu của Spotify AB; "YouTube Music" là nhãn hiệu của Google LLC; "SoundCloud" là nhãn hiệu của SoundCloud Global Limited & Co. KG; "Pandora" là nhãn hiệu của Pandora Media, LLC; "Discord" là nhãn hiệu của Discord Inc.; "Last.fm" là nhãn hiệu của Last.fm Ltd.

## Tải xuống

Mọi thứ đều có trên [Trang phát hành](../../releases/latest).

| Hệ điều hành | Tệp cài đặt |
|---|---|
| Windows | `songnhac-<version>.msi` |
| Mac, Apple Silicon (M1 hoặc mới hơn) | `songnhac-<version>-arm64.dmg` |
| Mac, Intel | `songnhac-<version>-x64.dmg` |
| Ubuntu / Debian / Mint | `songnhac_<version>_amd64.deb` |
| Linux khác (x64) | `songnhac-<version>-x86_64.AppImage` |

### Windows

Tải xuống `.msi` và chạy nó.

- Chỉ cài đặt cho người dùng Windows của bạn (không có quyền quản trị viên) vào `%LOCALAPPDATA%\Programs\songnhac`, với menu Bắt đầu và các phím tắt trên Màn hình.
- MSI không được ký mã nên SmartScreen có thể nói "Nhà xuất bản không xác định" trong lần đầu tiên: **Thông tin thêm > Vẫn chạy**.
- MSI mới hơn sẽ nâng cấp bản đã cài đặt. Việc gỡ cài đặt sẽ giữ lại thông tin đăng nhập và cài đặt của bạn (`%APPDATA%\songnhac`).
- **Cập nhật:** Sóng Nhạc kiểm tra bản phát hành của kho này hai lần một ngày và hỏi trước khi cài. Nếu đồng ý, ứng dụng tải MSI, xác minh mã SHA-256, cài đặt rồi tự mở lại. Để kiểm tra ngay, chọn **Cài đặt > Kiểm tra cập nhật**. Bản dựng tùy chỉnh có thể đặt `SONGNHAC_UPDATE_REPO` thành `chủ-kho/tên-kho`.

### Mac (bản dựng thử nghiệm)

1. Mở `.dmg` và kéo **Sóng Nhạc** vào **Applications**.
2. Ứng dụng chưa được Apple ký, vì vậy hãy chạy ứng dụng này một lần trong Terminal:
   ```
   xattr -cr /Applications/songnhac.app
   ```

### Linux (bản dựng thử nghiệm)

- **.deb** (Ubuntu, Debian, Mint): cài đặt nó với
  ```
  sudo apt install ./songnhac_<version>_amd64.deb
  ```
  sau đó mở Sóng Nhạc từ menu ứng dụng của bạn.
- **AppImage** (các bản phân phối khác): làm cho nó có thể thực thi được và chạy nó. Trên Ubuntu 24.04 hoặc mới hơn, có thể cần `--no-sandbox`:
  ```
  chmod +x songnhac-<version>-x86_64.AppImage
  ./songnhac-<version>-x86_64.AppImage --no-sandbox
  ```
- Trên máy tính để bàn Wayland, Sóng Nhạc chạy qua XWayland vì cửa sổ nhìn xuyên thấu của nó cần X11.

<a id="portable-mode"></a>

### Chế độ di động

Đặt một tệp trống có tên `portable.txt` bên cạnh `songnhac.exe` (trên máy Mac bên cạnh `songnhac.app`, trên Linux bên cạnh AppImage). Sau đó, Sóng Nhạc sẽ giữ thông tin đăng nhập, cài đặt, nội dung tải xuống và các tệp tạm thời trong thư mục `data` ở đó, chẳng hạn như ổ USB. Nó bắt đầu với các cài đặt mới và việc mở bằng các liên kết Windows và Spotify bị bỏ qua. Bạn vẫn thấy khi có bản cập nhật nhưng bạn tự thay thế các tệp (giữ `data` và `portable.txt`). Khóa Windows và macOS đã lưu các thông tin đăng nhập vào một máy tính và tài khoản, do đó bạn đăng nhập lại trên một máy tính và tài khoản khác. Từ nguồn: `node build.js --portable` (thêm `--skip-vmp` mà không cần tài khoản castLabs; Spotify Premium không phát được).

### API cục bộ

Các tập lệnh, tự động hóa gia đình và tác nhân AI trên cùng một máy tính có thể xem nội dung nào đang phát và nhấn nút của trình phát. Nó sẽ tắt cho đến khi bạn bật nó trong **Cài đặt > API cục bộ**, nơi bạn cũng sao chép mã thông báo của nó.

| Yêu cầu | Nó làm gì |
|---|---|
| `GET /api/v1/status` | Nội dung phát, vị trí, âm lượng, xáo trộn và lặp lại |
| `POST /api/v1/play`, `pause`, `toggle`, `stop`, `next`, `prev` | Các nút của người chơi |
| `POST /api/v1/volume` với `{"volume": 40}` | Âm lượng, 0 đến 100 |

```
curl -H "Authorization: Bearer <token>" http://127.0.0.1:8889/api/v1/status
curl -X POST -H "Authorization: Bearer <token>" http://127.0.0.1:8889/api/v1/toggle
```

Trong Windows PowerShell 5.1, `curl` là một lệnh khác: gõ `curl.exe`.

Chỉ máy tính này mới có thể kết nối và các trang web không thể sử dụng nó. Bất kỳ ai có mã thông báo đều có thể điều khiển trình phát: tạo một trình phát mới nếu nó bị rò rỉ.

#### Dành cho tác nhân AI (MCP)

API tương tự nói [MCP](https://modelcontextprotocol.io) tại `http://127.0.0.1:8889/mcp`, vì vậy nhân viên hỗ trợ có thể trả lời "đang phát gì?" hoặc "bài hát tiếp theo, yên tĩnh hơn một chút". Nó có ba công cụ: `get_status`, `control` (phát, tạm dừng, chuyển đổi, dừng, tiếp theo, trước) và `set_volume`.

**Settings > API cục bộ > MCP** sao chép nội dung cần dán vào tác nhân của bạn, bao gồm mã thông báo:

| Đặc vụ | Bạn nhận được gì |
|---|---|
| Mã Claude | `claude mcp add --transport http songnhac http://127.0.0.1:8889/mcp --header "Authorization: Bearer <token>"` |
| GitHub Copilot CLI | `copilot mcp add --transport http --header "Authorization: Bearer <token>" songnhac http://127.0.0.1:8889/mcp` |
| Song Tử CLI | `gemini mcp add --scope user --transport http --header "Authorization: Bearer <token>" songnhac http://127.0.0.1:8889/mcp` |
| Codex | Dòng cho `~/.codex/config.toml` (`[mcp_servers.songnhac]`, `url`, `http_headers`) |
| VS Code, Con trỏ và các mục khác | Một mục nhập `"songnhac"` (`type`, `url`, `headers`) cho `servers` trong `mcp.json` của VS Code hoặc `mcpServers` ở nơi khác |

Sóng Nhạc phải đang chạy với API cục bộ. Nó trả lời các ứng dụng khách MCP của bản sửa đổi 28/07/2026 và các phiên bản cũ hơn bắt đầu bằng `initialize`. Mã thông báo mới có nghĩa là dán lại thiết lập.

### Điều gì khác biệt trên Mac và Linux

Cả hai đều có các tính năng của phiên bản Windows. Một số thứ hoạt động hơi khác một chút:

- **Updates:** Sóng Nhạc cho bạn biết về phiên bản mới và cài đặt nó khi bạn đồng ý. `.deb` yêu cầu mật khẩu của bạn.
- **Nhạc thấp hơn khi ai đó nói chuyện:** trên máy Mac, nó cần macOS 14.4 trở lên, yêu cầu quyền trong lần đầu tiên. Trên Linux nó cần `pulseaudio-utils`.
- **Đã sao chép liên kết nhạc:** trên máy Mac, tính năng này tắt cho đến khi bạn bật trong Cài đặt > Liên kết.
- Các nút **Player:** nhấp chuột phải vào biểu tượng Sóng Nhạc trên Dock (Mac) hoặc thanh tác vụ (Linux), thay vì các nút trong bản xem trước trên thanh tác vụ Windows.
- Phím nóng **Global:** trên Linux với Wayland, máy tính để bàn có thể ngăn chúng hoạt động trong các ứng dụng khác.

Các phím đa phương tiện và các nút điều khiển hiện đang phát của hệ thống hoạt động trên cả ba.

## Thiết lập một lần (khoảng 3 phút)

**Spotify Free (mọi tài khoản, không cần thiết lập):** trong cửa sổ thư viện, chọn **Spotify Free (no Client ID)** và đăng nhập trên trang riêng của Spotify. Bài hát, danh sách phát, podcast và nghệ sĩ đã thích của bạn đến từ Spotify và âm thanh đến từ YouTube Music. Chuyển đổi sau trong **Cài đặt > Chế độ Spotify**.

**Spotify Premium (âm thanh riêng của Spotify):** Sóng Nhạc nói chuyện với Spotify thông qua **của riêng bạn** ứng dụng dành cho nhà phát triển Spotify miễn phí:

1. Đi tới <https://developer.spotify.com/dashboard>, đăng nhập và nhấp vào **Tạo ứng dụng**.
   - Tên và mô tả: bất cứ điều gì bạn thích.
   - **Redirect URI**: `http://127.0.0.1:8888/` (chính xác như thế này, với `/` ở cuối), sau đó là **Add**, rồi **Save**. Không có gì khác để đánh dấu: các hướng dẫn cũ hơn đề cập đến các hộp API Web và SDK phát lại trên web mà bảng điều khiển không còn có nữa.
2. Trong ứng dụng, hãy mở **User Management** rồi thêm tên và email của mọi tài khoản Spotify mà bạn sẽ đăng nhập vào Sóng Nhạc, bao gồm cả tài khoản của chính bạn. Spotify từ chối bất kỳ tài khoản nào không có trong danh sách này ("Người dùng chưa đăng ký ứng dụng này", lỗi 403).
3. Mở **Settings** của ứng dụng và sao chép **Client ID**.
4. Khởi động Sóng Nhạc, dán Client ID vào cửa sổ thư viện và nhấp vào **Connect**. Bạn đăng nhập trên trang riêng của Spotify; Sóng Nhạc không bao giờ nhìn thấy mật khẩu của bạn. Nếu trang chuyển thẳng đến **Agree** bằng một tài khoản mà bạn không muốn nói đến, hãy nhấp vào **Không phải bạn?** để đăng nhập bằng một tài khoản khác.

Chế độ Spotify Premium cần có **Spotify Premium** (quy tắc của Spotify để phát lại trong ứng dụng của bên thứ ba). Nếu không có Premium, hãy sử dụng Spotify Free ở trên.

Trình phát **Local không cần thiết lập:** chọn **Local player**, sau đó **Mở thư mục** hoặc **Mở (các) tệp ** hoặc thả các tệp âm thanh vào Sóng Nhạc.

**YouTube Music không cần thiết lập:** chọn **YouTube Music** khi Sóng Nhạc khởi động (hoặc nhấp vào biểu tượng trên trình phát để chuyển đổi). Đăng nhập bằng tài khoản Google của bạn từ thư viện để nhận danh sách phát và nhạc đã thích của bạn; tìm kiếm và Khám phá công việc mà không cần đăng nhập.

**SoundCloud cũng không cần thiết lập:** chọn **SoundCloud**; tìm kiếm, khám phá và chơi ngay công việc. Đối với Lượt thích và danh sách phát của bạn, hãy sử dụng **Đăng nhập vào SoundCloud** trong thư viện: Trang đăng nhập của SoundCloud sẽ mở trong một cửa sổ và khi bạn đã đăng nhập, Sóng Nhạc sẽ tự giữ thông tin đăng nhập mới. Việc kiểm tra bot của SoundCloud đôi khi từ chối đăng nhập từ một số mạng; sau đó sử dụng **Đăng nhập bằng token** được ủy quyền thay thế: mở soundcloud.com trong Firefox hoặc Chrome, đăng nhập, nhấn F12 và sao chép giá trị của cookie `oauth_token` (Firefox: Storage > Cookies; Chrome: Application > Cookies), sau đó dán vào Sóng Nhạc. Nó nằm trên PC của bạn, chỉ được gửi tới SoundCloud và tồn tại khoảng một ngày; Đăng xuất sẽ loại bỏ nó.

**Radio và TuneIn không cần thiết lập:** chọn **Radio** hoặc **TuneIn**. Không cần tài khoản.

**Navidrome:** chọn **Navidrome**, sau đó nhập địa chỉ máy chủ, tên người dùng và mật khẩu của bạn. Hoạt động với mọi máy chủ Subsonic / OpenSubsonic. Mật khẩu không bao giờ được lưu: Sóng Nhạc chỉ giữ mã thông báo đăng nhập, được mã hóa trên PC của bạn.

**Plex:** chọn **Plex**, sau đó **Đăng nhập bằng Plex.tv** trong thư viện. Trang riêng của Plex sẽ mở trong trình duyệt của bạn và Sóng Nhạc sẽ tự tìm thấy máy chủ của bạn. Bạn cần Máy chủ đa phương tiện Plex có thư viện Nhạc. Nếu không tìm thấy, thay vào đó hãy sử dụng **Connect với URL máy chủ & Token**.

**Pandora (chỉ thử nghiệm, ở Hoa Kỳ):** chọn **Pandora** có logo, sau đó **Đăng nhập vào Pandora** trong thư viện (email và mật khẩu Pandora của bạn; tài khoản miễn phí hoặc trả phí). Pandora là đài phát thanh: các đài của bạn được liệt kê dưới dạng danh sách phát, **Shuffle (tất cả các đài)** phát tất cả các đài đó và **Search** bắt đầu một đài mới từ một nghệ sĩ, bài hát hoặc thể loại (Pandora không thể phát một bài hát bạn chọn). Một đài phát liên tục: Sóng Nhạc yêu cầu Pandora phát một số bài hát tiếp theo bất cứ khi nào danh sách sắp hết. Nhấp chuột phải vào một bài hát dành cho **Thumbs up**, **Thumbs down** (nó sẽ bị bỏ qua nếu đang phát) hoặc **Tôi chán bài hát này**. Pandora yêu cầu bạn nhập lại mật khẩu sau mỗi vài giờ, vì vậy Sóng Nhạc sẽ giữ mật khẩu đó, khóa bằng khóa hệ thống (bảo vệ riêng của Windows, Móc khóa Mac); nơi không có chìa khóa, không có gì được lưu giữ và bạn đăng nhập mỗi lần. Pandora chỉ phát từ Mỹ.

**Last.fm (tùy chọn):** **Settings (Ctrl+P) > Last.fm > Kết nối với Last.fm...** giải thích các bước: tạo tài khoản API Last.fm miễn phí một lần, dán khóa API và bí mật chung, sau đó cho phép Sóng Nhạc trên trang của Last.fm trong trình duyệt của bạn.

## Tính năng

**Player và windows**
- Cửa sổ chính với thời gian 7 đoạn, cuộn tiêu đề, trình hiển thị, âm lượng, cân bằng, tìm kiếm và các nút vận chuyển cổ điển.
- Windows gắn và gắn chặt với nhau (cũng như khi bạn thay đổi kích thước chúng), có thể thay đổi kích thước, cuộn lại (nhấp đúp vào thanh tiêu đề) và di chuyển trên các màn hình.
- Kích thước: Bình thường, Trung bình, Lớn hoặc bất kỳ kích thước nào: kéo báng cầm ở góc dưới bên phải của trình phát (nó sẽ chuyển sang kích thước sắc nét khi bạn thả tay đến gần một; kích thước của riêng bạn hiển thị là **Size > Custom**). ** tùy chọnLuôn ở trên cùng**.
- **Bánh xe chuột** trên trình phát thay đổi âm lượng (trên thanh trượt cân bằng: số dư).
- Các nhấp chuột sẽ chuyển qua không gian trống tới các ứng dụng đằng sau nó.
- Windows luôn mở ở nơi bạn có thể nhìn thấy chúng: một cửa sổ sẽ mở ngoài màn hình hoặc giữa hai màn hình sẽ mở ở giữa màn hình của trình phát.
- Các menu dài (nhiều danh sách phát) tự cuộn khi bạn di chuột đến gần cạnh trên hoặc dưới của chúng hoặc bằng con lăn chuột.
- **Chế độ mini**: chỉ có thanh trình phát.
- Menu tùy chọn ****: **O** ở cạnh trái của người chơi mở các cài đặt chính, giao diện, thời gian đã trôi qua / còn lại, luôn ở trên cùng, kích thước gấp đôi, lặp lại và xáo trộn. Các chữ O A I D V sẽ sáng lên khi chúng được bật.
- **Tiếp tục nơi bạn đã dừng lại** (Cài đặt): sau khi khởi động lại, nhấn Phát và bài hát cuối cùng sẽ tiếp tục ở nơi nó đã dừng.
- **Đầu ra âm thanh** (Cài đặt): phát trên mọi loa hoặc tai nghe, không chỉ mặc định của Windows.
- **Âm thanh khởi động** (Cài đặt): chọn bất kỳ tệp âm thanh nào của riêng bạn và Sóng Nhạc phát tệp đó mỗi lần khởi động, ở mức âm lượng và đầu ra âm thanh của bạn, giống như trình phát intro cổ điển chào đón bạn. Không có âm thanh đi kèm với Sóng Nhạc. Muốn có phần giới thiệu Winamp llama cổ điển? Đó là `demo.mp3` ("Llama Whippin' Intro" của DJ Mike Llama), có trong thư mục chương trình của mọi bản cài đặt Winamp cổ điển; [notpeter/winamp-demo](https://github.com/notpeter/winamp-demo) liệt kê các phiên bản của nó.
- **Song Popup** (Settings): một ghi chú nhỏ có bìa ở góc màn hình khi bài hát mới bắt đầu.
- **Song trên nút thanh tác vụ** (Cài đặt): tên bài hát và tiến trình trên nút thanh tác vụ của Sóng Nhạc.

<p align="center"><img src="docs/screenshots/mini-mode.png" alt="Sóng Nhạc in mini mode" width="440"></p>

**Lngôn ngữ**
- **Settings > Ngôn ngữ**: tiếng Anh hoặc tiếng Thụy Điển. Lần khởi động đầu tiên tuân theo ngôn ngữ hệ thống của bạn.

**Giao diện và bộ chỉnh âm**
- Giao diện Winamp cổ điển (`.wsz`): thả một cái vào hoặc chọn nó từ menu giao diện. Trình phát, bộ chỉnh âm, danh sách phát, thư viện và mọi cửa sổ khác đều tuân theo nó. ** Skin mặc định** quay trở lại.
- **Giao diện tích hợp:** Các lượt cài đặt mới bắt đầu với giao diện **Classic**. Cũng bao gồm: Hổ phách cổ điển, Anh đào cổ điển, Ngọc lục bảo cổ điển, Bento Classified và Nucleo NLog.
- **Logo:** một làn da hiển thị logo riêng. Bật **Settings > logo của Sóng Nhạc trên skin** để có Sóng Nhạc ở đó, với màu sắc dịch vụ của nó (Spotify xanh lá cây, YouTube Music đỏ, SoundCloud cam, Trình phát cục bộ xanh nhạt, Navidrome tím, Plex cam và đen, Radio màu xanh bạc hà, TuneIn xanh mòng két, Pandora xanh dương). Dù bằng cách nào, một cú nhấp chuột vào đó sẽ chuyển đổi dịch vụ âm nhạc. Các nút của thư viện và Đang phát có màu của giao diện.
- Bộ cân bằng **** 10 băng tần với các cài đặt trước (Cổ điển, Câu lạc bộ, Khiêu vũ, Âm trầm đầy đủ và hơn thế nữa), trong cửa sổ riêng.

Cửa sổ **Visualizer**
- Một cửa sổ riêng biệt, có thể thay đổi kích thước với giao diện **17**: Lửa, Bạc, Gương, Phạm vi, Thác nước, Vòng tròn, Cổ điển, Cầu vồng, Đèn neon, Đèn LED, Đường thẳng, Trường sao, Đường hầm, Vòng, Phạm vi pha, Đài phun nước và Plasma.
- ◀ ▶ chuyển đổi giao diện, 🎲 chọn ngẫu nhiên một giao diện và menu chuột phải có thể chọn giao diện mới của **a với mỗi bài hát**.

<p align="center"><img src="docs/screenshots/visualizer-neon.png" alt="Visualizer: Neon" width="270"> <img src="docs/screenshots/visualizer-plasma.png" alt="Visualizer: Plasma" width="270"> <img src="docs/screenshots/visualizer-fountain.png" alt="Visualizer: Fountain" width="270"> <img src="docs/screenshots/visualizer-line.png" alt="Visualizer: Line" width="270"></p>

**MilkDrop**
- Trình hiển thị MilkDrop (Butterchurn) phản ứng với âm thanh của chính Sóng Nhạc. Nó chạy trong cửa sổ riêng hoặc toàn màn hình, với nút lời bài hát ở trên cùng.
- **Nhận cài đặt trước MilkDrop**: tìm kiếm bộ sưu tập cài đặt trước trực tuyến lớn từ bên trong Sóng Nhạc và thêm những cài đặt trước bạn thích.
- **Cài đặt trước yêu thích**: nhấn ☆ (hoặc `F`) trên cài đặt trước bạn thích. ▼ bên cạnh liệt kê các mục yêu thích của bạn và **Chỉ các mục yêu thích của tôi** giữ Tiếp theo, Ngẫu nhiên và Tự động trong số đó.
- Lời bài hát luôn hiển thị trên MilkDrop (giống như cửa sổ lời bài hát) và nhận xét bài hát có thể chạy dọc phía dưới.

<p align="center"><img src="docs/screenshots/milkdrop.png" alt="The MilkDrop visualizer" width="430"> <img src="docs/screenshots/get-presets.png" alt="The Get MilkDrop presets window" width="430"></p>
<p align="center"><img src="docs/screenshots/milkdrop-favorites.png" alt="MilkDrop with synced lyrics on top and the favorite presets list open, with Only my favorites" width="600"></p>

**Âm nhạc của bạn**
- **LLibrary**: Bài hát đã thích, Đã phát gần đây, Bài hát hàng đầu và Nghệ sĩ hàng đầu, Album đã lưu, nghệ sĩ đã theo dõi, podcast và tất cả danh sách phát của bạn. **Nhấp đúp vào** một danh sách phát trong thanh bên để phát.
- **Danh sách phát của người khác** (danh sách bạn theo dõi, của chính Spotify, từ tìm kiếm) hiển thị 100 bài hát đầu tiên của họ; **Play** phát tất cả.
- **Lệnh tìm kiếm**: gõ `artist:"Nas"`, `album:"Illmatic"`, `track:"One Love"`, `year:1994` hoặc `year:1990-1999` vào hộp tìm kiếm, riêng lẻ hoặc cùng nhau. **?** bên cạnh liệt kê chúng. Chúng hoạt động trong Spotify, YouTube Music, Navidrome, Plex và trình phát Cục bộ, bên trong Bài hát và danh sách phát đã thích cũng như trong SoundCloud (nghệ sĩ và bản nhạc). Một năm cần có những kết quả nói lên một điều: trong YouTube Music, Navidrome và Plex đó là tab Album. Spotify Premium còn có `genre:"hip hop"`, `tag:new`, `tag:hipster` và `isrc:`; những bài hát đó và nhiều năm bài hát, hãy hỏi API Web của Spotify.
- **Search**: Tìm kiếm trên toàn Spotify. Thay vào đó, khi Bài hát đã thích hoặc danh sách phát đang mở, hộp tìm kiếm sẽ tìm kiếm bên trong danh sách đó.
- **Trình chỉnh sửa danh sách phát:** Kéo bài hát để đổi thứ tự, thêm hoặc xóa bài, tạo, đổi tên và xóa danh sách phát. Thay đổi đối với danh sách phát Spotify do bạn tạo được lưu vào Spotify.
- Cửa sổ **Up Next** và **Queue** hiển thị nội dung phát tiếp theo và các bài hát bạn đã xếp hàng đợi. Cả hai đều có thể được thay đổi kích thước.
- **GChuyển tới album** (nhấp chuột phải vào bài hát): mở album của bài hát, với Spotify, YouTube Music, Navidrome, Plex và các tệp cục bộ của bạn.
- **Nhạc tương tự sau khi tìm kiếm**: phát một bài hát từ Tìm kiếm và danh sách các nghệ sĩ có liên quan sẽ theo dõi bài hát đó thay vì các kết quả tìm kiếm khác. Các nghệ sĩ bị cách ly, các phiên bản karaoke và nhạc cụ bị loại bỏ, một số bài hát yêu thích của bạn được trộn vào, các bài hát được phát gần đây không bị lặp lại và việc bỏ qua một nghệ sĩ sớm sẽ phát ít bài hát hơn.
- Cửa sổ **Artist**: tiểu sử và liên kết (MusicBrainz, Wikipedia), đĩa hát, theo dõi và hủy theo dõi.
- Thông tin bài hát **** và **lyrics** (LRCLIB) được đồng bộ hóa trong Đang phát.
- Lời bài hát sai hay thiếu? **Search** trong cửa sổ lời bài hát: nhập bài hát và nghệ sĩ, chọn lời bài hát phù hợp và Sóng Nhạc sẽ giữ nguyên lựa chọn của bạn cho bài hát đó. **Sớm/Sau** sửa thời gian.
- **LChủ đề lời bài hát**: Mặc định, Người chơi, Hoàng hôn, Neon, Giấy, Đại dương, Hổ phách, Karaoke, Sạch sẽ, Lửa hoặc theo làn da.
- **Tải lên lời bài hát**: nếu LRCLIB không có bài hát nào, hãy dán chúng hoặc mở tệp `.lrc` / `.txt` (thuần túy hoặc được đồng bộ hóa) và chia sẻ chúng trên LRCLIB cho mọi người.

<p align="center"><img src="docs/screenshots/lyrics-neon.png" alt="Lyrics theme: Neon" width="210"> <img src="docs/screenshots/lyrics-sunset.png" alt="Lyrics theme: Sunset" width="210"> <img src="docs/screenshots/lyrics-karaoke.png" alt="Lyrics theme: Karaoke" width="210"> <img src="docs/screenshots/lyrics-paper.png" alt="Lyrics theme: Paper" width="210"></p>
<p align="center"><img src="docs/screenshots/upload-lyrics.png" alt="The Upload lyrics window" width="430"></p>
- **Khám phá âm nhạc mới**: một mạng lưới các bản cover với bản phối dành riêng cho bạn. **Bản phối mới** và **More**, mỗi bản có 20 bài hát.

**Spotify Miễn phí (không có Premium, không có Client ID)**
- Đăng nhập bằng bất kỳ tài khoản Spotify nào, cả tài khoản miễn phí. Thư viện, danh sách phát, podcast, nghệ sĩ và tìm kiếm của bạn đến từ trình phát web của Spotify; mỗi bài hát phát từ YouTube Music.
- Mỗi bài hát được khớp trên YouTube Music theo tiêu đề, nghệ sĩ và độ dài. Sai lầm à? Thông tin bài hát > **Sai bài hát? Chọn ** khác sẽ sửa nó vĩnh viễn.
- Các thay đổi của bạn được lưu trên Spotify: thích và không thích, thêm bài hát vào danh sách phát (cũng bằng cách kéo bài hát vào đó), xóa bài hát, kéo để sắp xếp lại, tạo và xóa danh sách phát, lưu danh sách phát của người khác.
- Nút **crown** trong thư viện (bên cạnh Discord) chuyển đổi giữa Spotify Premium (sáng) và Spotify Free chỉ bằng một cú nhấp chuột mà không cần đăng nhập lại.

Trình phát **Local: tệp nhạc của riêng bạn**
- MP3, FLAC, M4A, OGG / Opus và WAV, cùng với thẻ, bìa (được nhúng hoặc `cover.jpg` / `folder.jpg`) và lời bài hát (tệp `.lrc` bên cạnh bài hát hoặc lời bài hát trong tệp).
- **Âm nhạc của tôi**: Tất cả các bài hát, Album, Nghệ sĩ và Thư mục của bạn, với hộp tìm kiếm lọc chúng. **Sort** sắp xếp chúng theo tiêu đề, nghệ sĩ, album hoặc tên tệp. **+ Thêm các bản tải xuống Sóng Nhạc** thêm các bài hát bạn đã tải xuống. Các tập tin được thêm hoặc thay đổi sẽ tự hiển thị.
- Bộ chỉnh âm, bộ hiển thị và MilkDrop đều hoạt động và các tệp của bạn có thể nằm trong danh sách phát hỗn hợp bên cạnh các bài hát được phát trực tuyến. Thông tin bài hát có **Hiển thị trong thư mục**.
- Các tệp chỉ được phát từ các thư mục và tệp bạn đã chọn; không có gì được gửi đi bất cứ đâu.

**Nhận xét bài hát (YouTube Music và SoundCloud)**
- Menu chính > **Bình luận bài hát**: các bình luận của bài hát đang phát di chuyển giống như kênh IRC (`[01:23] <name> text`).
- **SoundCloud:** nhận xét xuất hiện tại thời điểm đó trong bài hát, giống như một cuộc trò chuyện trực tiếp và bạn có thể đăng nhận xét của riêng mình tại thời điểm hiện tại.
- **YouTube Music:** nhận xét của video kèm theo câu trả lời; thích họ, đăng bài của riêng bạn và đăng ký. Thời gian viết trong một bình luận nhảy đến thời điểm đó.

**Tải xuống và nhập**
- Nhấp chuột phải vào bài hát hoặc danh sách phát > **Download...**: M4A hoặc MP3 với tiêu đề, nghệ sĩ, album và bìa, trong một thư mục được đặt tên theo danh sách phát, cùng với `.m3u8` tùy chọn. Các bài hát Spotify được khớp trên YouTube Music; Các bài hát SoundCloud đến từ SoundCloud, là tệp gốc của nghệ sĩ khi họ cho phép tải xuống.
- Danh sách của tôi > liên kết **SoundCloud...**: dán bài hát, danh sách phát, album hoặc trang của ai đó SoundCloud để tải xuống.
- Danh sách của tôi > **Import...**: mở tệp danh sách phát (CSV từ TuneMyMusic, Xuất khẩu, Soundiiz và các tệp khác). Mỗi bài hát được tìm thấy trên YouTube Music và được đánh dấu màu xanh lá cây, vàng hoặc đỏ; lưu nó dưới dạng danh sách phát hỗn hợp hoặc tải xuống.
- Không bao gồm các công cụ tải xuống ([yt-dlp](https://github.com/yt-dlp/yt-dlp) và ffmpeg): lần tải xuống đầu tiên sẽ tìm nạp chúng từ các bản phát hành chính thức và kiểm tra dấu vân tay của chúng.

**YouTube Music (đang thử nghiệm)**
- Chọn một dịch vụ khi bắt đầu hoặc chuyển đổi bất kỳ lúc nào bằng logo. Toàn bộ da chuyển sang màu đỏ ở chế độ YouTube Music.
- **Dịch vụ âm nhạc của bạn**: lần đầu tiên Sóng Nhạc khởi động (và sau khi cập nhật thêm dịch vụ), nó sẽ hỏi bạn sử dụng dịch vụ nào. Chỉ những thứ đó mới hiển thị trong Chọn nhạc của bạn và trong nút chuyển của logo. Thay đổi chúng bằng **Nhấp chuột phải vào logo** (đánh dấu hoặc bỏ đánh dấu, danh sách vẫn mở), với **Edit services** trong Chọn nhạc của bạn hoặc trong **Cài đặt > Dịch vụ âm nhạc > Dịch vụ hiển thị**.
- Các cửa sổ và điều khiển giống nhau: danh sách phát, Tiếp theo, hàng đợi, Đang phát, lời bài hát, chế độ mini, phím media và phím nóng.
- Không có quảng cáo. Khám phá (lựa chọn của YouTube Music dành cho bạn), tìm kiếm với các bộ lọc Tất cả / Bài hát / Video / Album / Nghệ sĩ / Danh sách phát, Nhạc đã thích và danh sách phát của bạn.
- Luôn là phiên bản âm thanh của bài hát; **Video** trong Đang phát hiển thị video nhạc thay vì bìa.
- Lời bài hát cho video ca nhạc cũng vậy: bài hát và nghệ sĩ được đọc từ tiêu đề của video.
- Chỉ dịch vụ bạn sử dụng mới chạy, vì vậy chế độ YouTube Music không bao giờ gửi yêu cầu cho Spotify.

**SoundCloud (đang thử nghiệm)**
- Dịch vụ thứ ba, với giao diện màu cam SoundCloud. Các cửa sổ và điều khiển giống như hai cái còn lại.
- Tìm kiếm với Mọi thứ / Bản nhạc / Người / Album / Danh sách phát, Khám phá (các phần riêng của SoundCloud dưới dạng lưới các bìa), Lượt thích và danh sách phát của bạn.
- Nhấp chuột phải vào bài hát để thích hoặc thêm nó vào một trong các danh sách phát SoundCloud của bạn; nhấp chuột phải vào album, nghệ sĩ hoặc danh sách phát để phát, xếp hàng hoặc thêm mà không cần mở.
- Các bài hát chỉ có trên SoundCloud Go+ được đánh dấu "(Go+)" và bị bỏ qua. Nếu SoundCloud yêu cầu kiểm tra xem bạn có phải là con người hay không, **Verify SoundCloud** sẽ xuất hiện trong thư viện.

**Radio (đài trực tiếp)**
- Hàng chục nghìn đài phát thanh internet trực tiếp từ [Radio Browser](https://www.radio-browser.info/), một thư mục mở, miễn phí. Không cần tài khoản.
- Tìm kiếm theo tên, thể loại hoặc quốc gia hoặc mở **Discover**: Được bình chọn nhiều nhất, Được chơi nhiều nhất, Chơi gần đây, Lo-Fi & Chill, Jazz, Rock, Pop và News & Talk.
- Giữ những đài bạn thích trong **Các đài yêu thích** và đưa các đài vào danh sách phát hỗn hợp. Bộ chỉnh âm và bộ hiển thị cũng hoạt động.
- Cảm ơn **zubir2k**.

**TuneIn (đài trực tiếp và podcast)**
- Thư mục riêng của TuneIn: các đài xu hướng, địa phương, âm nhạc, tin tức và thể thao hoặc theo vị trí và ngôn ngữ. Tìm kiếm sẽ tìm thấy các đài và podcast.
- Hiển thị bài hát hoặc chương trình trên sóng. Các đài yêu thích được lưu giữ trên PC của bạn. Không cần tài khoản.
- Nó sử dụng dịch vụ TuneIn chưa được ghi chép chính thức, vì vậy TuneIn có thể thay đổi dịch vụ này.

**Pandora (thử nghiệm, chỉ ở Hoa Kỳ)**
- Các đài của bạn được liệt kê dưới dạng danh sách phát và **Shuffle (tất cả các đài)** phát tất cả các đài đó theo cách hỗn hợp. Bắt đầu đài mới từ nghệ sĩ, bài hát hoặc thể loại hoặc xóa một đài.
- **TThumb up**, **TThumb down** và **Tôi đã chán bài hát** này, trên menu chuột phải của bài hát.
- Mới và chưa được thử nghiệm nhiều với tài khoản thật: [cho chúng tôi biết mọi chuyện diễn ra như thế nào](https://discord.gg/NGJ5wzVEd5).
- Cảm ơn **jasonkemm**.

**Navidrome (máy chủ của riêng bạn)**
- Phát nhạc trên máy chủ Navidrome (hoặc bất kỳ Subsonic / OpenSubsonic) nào của riêng bạn, với giao diện màu tím. Cửa sổ và điều khiển giống như các dịch vụ khác.
- Tìm kiếm (bài hát, album, nghệ sĩ), Khám phá (danh sách album, bài hát ngẫu nhiên), album, nghệ sĩ, Bài hát / album / nghệ sĩ được gắn dấu sao và danh sách phát của bạn: tạo, thêm, xóa, sắp xếp lại, đổi tên, công khai / riêng tư, xóa.
- Gắn dấu sao và bỏ gắn dấu sao cho các bài hát, album và nghệ sĩ. Các lượt chơi được gửi đến máy chủ của bạn.
- Lời bài hát: lời bài hát được tính giờ trên máy chủ của bạn trước tiên, sau đó là LRCLIB, sau đó là lời bài hát đơn giản của máy chủ.
- **Download** sao chép tệp gốc từ máy chủ của bạn, bao gồm thẻ và bìa (không cần yt-dlp hoặc ffmpeg).
- Cảm ơn **seegerd89**.

**Plex (máy chủ của riêng bạn)**
- Phát nhạc trên Máy chủ phương tiện Plex của riêng bạn, với biểu tượng màu cam và nửa cam, nửa đen. Cửa sổ và điều khiển giống như các dịch vụ khác.
- Tìm kiếm (bài hát, album, nghệ sĩ), Khám phá (được thêm gần đây, phát gần đây, được phát nhiều nhất, album ngẫu nhiên và được xếp hạng cao nhất), Bài hát / album / nghệ sĩ được xếp hạng hàng đầu và danh sách phát của bạn: tạo, thêm, xóa, sắp xếp lại, đổi tên, xóa.
- Xếp hạng bài hát, album và nghệ sĩ 5 sao hoặc xóa xếp hạng. Số lượt phát trên máy chủ của bạn.
- Lời bài hát: lời bài hát được tính giờ trên máy chủ của bạn trước tiên, sau đó là LRCLIB, sau đó là lời bài hát đơn giản của máy chủ.
- **Download** sao chép tệp gốc từ máy chủ của bạn (không cần yt-dlp hoặc ffmpeg).
- Cảm ơn **zubir2k**.

**Artists (YouTube Music và SoundCloud)**
- Nhấp vào một nghệ sĩ sẽ mở ra cửa sổ nghệ sĩ có tiểu sử, thông tin chi tiết và liên kết Wikipedia (MusicBrainz), được tra cứu theo tên.

**Discord hoạt động**
- Nút Discord (bên cạnh phát ngẫu nhiên) hiển thị **"Đang nghe YouTube Music"** hoặc **"Đang nghe SoundCloud"** trên hồ sơ Discord của bạn, cùng với bài hát, nghệ sĩ, bản cover và thanh tiến trình. Không có gì hiển thị trong khi tạm dừng.
- Thiết lập một lần trong **Settings > Hoạt động Discord...**: tạo một ứng dụng Discord cho mỗi dịch vụ trong Cổng thông tin dành cho nhà phát triển của Discord (có tên là "YouTube Music" / "SoundCloud", tiêu đề hiển thị) và dán ID ứng dụng của nó. Đối với Spotify, Discord đã tự hiển thị khả năng nghe của bạn khi Spotify được kết nối trong Discord.

**Last.fm scrobbling**
- Các bài hát bạn phát trên bất kỳ dịch vụ nào đều được thêm vào hồ sơ Last.fm của bạn: "đang phát" khi một bài hát bắt đầu, một âm thanh scrobble khi bạn đã nghe được một nửa bài hát (hoặc 4 phút). Podcast và bài hát dưới 30 giây không được tính. Ngoại tuyến, các bài viết sẽ chờ và được gửi sau.

**Danh sách phát hỗn hợp**
- Cửa sổ danh sách phát hiển thị từng bài hát theo màu của dịch vụ: xanh Spotify, đỏ YouTube Music, cam SoundCloud, vàng Plex, tím Navidrome, xanh lam nhạt của trình phát cục bộ, xanh lam Pandora, xanh bạc hà của đài. Kéo các bài hát từ thư viện hoặc Khám phá vào.
- **MY LISTS** (bên cạnh LIST OPTS): danh sách của riêng bạn, được lưu trên PC, với các bài hát từ mọi dịch vụ (và các tệp của riêng bạn) cạnh nhau.
- Khi bài hát tiếp theo đến từ một dịch vụ khác, Sóng Nhạc sẽ tự chuyển đổi, thường trong vòng chưa đầy một giây. Cửa sổ đang mở của bạn vẫn mở.

**Tích hợp Windows**
- Bài hát, nghệ sĩ và ảnh bìa trong màn hình khóa và cửa sổ truyền thông của Windows. Các nút của nó và phím media trên bàn phím của bạn điều khiển Sóng Nhạc.
- Các nút Trước, Phát, Tạm dừng, Dừng và Tiếp theo trong bản xem trước trên thanh tác vụ.
- Hiển thị trên thanh tác vụ và Alt-Tab giống như bất kỳ ứng dụng nào.

**Light trên PC** của bạn
- Khi Sóng Nhạc được thu nhỏ hoặc ở trong khay, không có gì được rút ra, do đó, nó hầu như không sử dụng bộ xử lý trong khi phát nhạc (khoảng 0,5% một lõi trong thử nghiệm của chúng tôi).
- Trang web Spotify ẩn bỏ qua quá trình kiểm tra và theo dõi đăng nhập của Google và đóng sau một phút không sử dụng.
- Bộ nhớ, được đo trên Windows với 1.0.347: khoảng 260 MB với trình phát cục bộ, khoảng 310 MB với SoundCloud và khoảng 450 MB khi phát YouTube Music.

**Giới thiệu**
- **About** có các tab dành cho Sóng Nhạc, Tín dụng, Phím tắt và lịch sử Phiên bản.

<p align="center"><img src="docs/screenshots/about.png" alt="The About window" width="430"></p>

## Phím tắt

| Hành động | Phím |
|---|---|
| Phát / tạm dừng | `Space` |
| Bài hát tiếp theo / trước | `Ctrl + →` / `Ctrl + ←` |
| Xáo trộn / lặp lại | `Ctrl + S` / `Ctrl + R` |
| Tăng/giảm âm lượng | `Ctrl + ↑` / `Ctrl + ↓` (hoặc `↑` / `↓`) |
| Tắt tiếng / bật tiếng | `Ctrl + Shift + ↓` |
| Âm lượng bằng chuột | Con lăn chuột trên đầu phát |
| Tìm kiếm 5 giây | `←` / `→` |
| Tìm kiếm Spotify | `Ctrl + K` hoặc `Ctrl + L` |
| Tìm kiếm trong danh sách phát đang mở hoặc Bài hát đã thích | `Ctrl + F` |
| Tạo danh sách phát mới | `Ctrl + N` |
| Quay lại / chuyển tiếp trong thư viện | `Alt + ←` / `Alt + →` |
| Cài đặt | `Ctrl + P` |
| Thời gian đã trôi qua / còn lại | `Ctrl + T` |
| Kích thước gấp đôi | `Ctrl + D` |
| Phím cổ điển | `Z` trước, phát `X`, tạm dừng `C`, dừng `V`, `B` tiếp theo, xáo trộn `S`, lặp lại `R`, thư viện `L` |

Trong khi bạn đang nhập vào một hộp (tìm kiếm, tên danh sách phát, hộp thoại), các phím sẽ di chuyển đến hộp đó. Các ngoại lệ duy nhất là `Ctrl + K`, `Ctrl + L` và `Ctrl + F`, chỉ đưa bạn đến hộp tìm kiếm.

## Được xây dựng để tránh thời gian hồi chiêu của Spotify

Các ứng dụng Spotify ở chế độ nhà phát triển bị chặn trong một giờ hoặc hơn khi chúng yêu cầu quá thường xuyên. Sóng Nhạc được thiết kế để hỏi ít nhất có thể:

- **Các bản sao đã lưu trên PC của bạn.** Danh sách phát được lưu cùng với tem phiên bản của Spotify, do đó danh sách phát chỉ tải xuống lại khi nó thực sự thay đổi. Album, nghệ sĩ, kết quả tìm kiếm, danh sách hàng đầu và chi tiết bài hát cũng được lưu, mỗi cái miễn là nó có ý nghĩa.
- Dòng yêu cầu **One.** Các yêu cầu được gửi đi một vài lần cùng lúc với những khoảng trống nhỏ. Những công việc lớn diễn ra chậm nhất. Khi Spotify yêu cầu chờ, Sóng Nhạc sẽ đợi chính xác theo thời gian Spotify nói (tiêu đề `Retry-After`) và chỉ tạm dừng loại yêu cầu đó.
- **Giới hạn an toàn.** Các loại yêu cầu mà Spotify chặn trong thời gian dài được tính. Vượt qua con số an toàn trong nửa giờ, Sóng Nhạc sử dụng bản sao đã lưu của nó hoặc tuyến đường khác (Tìm kiếm) trước khi Spotify chặn.
- **Không có yêu cầu nào bị lãng phí.** Up Next được thực hiện cục bộ. Danh sách danh sách phát làm mới sau mỗi 30 phút, kiểm tra trang đầu tiên trước khi tìm nạp phần còn lại và tạm dừng khi bạn vắng nhà. Những thay đổi của riêng bạn sẽ cập nhật trực tiếp các bản sao đã lưu thay vì tải xuống lại.
- **Vẫn có thể sử dụng được trong khi chặn.** Danh sách phát, album và nghệ sĩ đã lưu tiếp tục mở trong khi Spotify khiến bạn phải chờ đợi.

Các bản sao đã lưu chiếm rất ít dung lượng (dưới 1 MB đối với một thư viện thông thường). Mọi thứ không được sử dụng trong 60 ngày sẽ tự động được dọn sạch và **Settings > Clear cache** sẽ dọn sạch tất cả.

## Giới hạn của Spotify (không phải lỗi)

- **Danh sách phát của người khác:** kể từ tháng 2 năm 2026, Spotify chỉ cho phép các ứng dụng liệt kê các bài hát trong danh sách phát mà bạn đã tạo hoặc cộng tác. Đối với các danh sách phát công khai khác, Sóng Nhạc đọc 100 bài hát đầu tiên của họ từ trình phát nhúng công khai của Spotify (không có tên album hoặc bìa ở đó); **Play** vẫn phát tất cả. Danh sách phát riêng tư của người khác không thể được liệt kê.
- **Kết quả tìm kiếm:** Spotify cung cấp 10 ứng dụng như thế này cùng một lúc. Sóng Nhạc ghép 25 lại với nhau; **More** thêm 25.
- **Accounts: Các ứng dụng Spotify ở chế độ phát triển ** hoạt động cho chủ sở hữu cộng với tối đa 5 người dùng được thêm vào Quản lý người dùng.
- **Genres:** Spotify không còn cung cấp các thể loại ứng dụng hoặc nghệ sĩ liên quan nữa, do đó, bản phối âm nhạc tương tự sẽ lấy các nghệ sĩ liên quan từ API công khai miễn phí của Deezer (chỉ tên nghệ sĩ được gửi).

## Khắc phục sự cố

- **Màu trắng nhấp nháy:** Sóng Nhạc vẽ các cửa sổ của nó bằng cạc đồ họa của bạn, điều mà một số trình điều khiển đồ họa cũ hơn hoặc có lỗi không thể xử lý được. Chọn **Settings > Tăng tốc phần cứng > Luôn tắt** và khởi động lại. **Automatic** (mặc định) đã tắt tính năng này trên các trình điều khiển rất cũ và sau khi phần đồ họa của Sóng Nhạc gặp sự cố hai lần. Khi tắt nó đi, mọi thứ vẫn hoạt động; MilkDrop chạy chậm hơn.

## Quyền riêng tư

- Thông tin đăng nhập và cài đặt của bạn vẫn còn trên PC (`%APPDATA%\songnhac`). Không có máy chủ Sóng Nhạc.
- Bộ hiển thị trực quan phân tích cục bộ âm thanh của Sóng Nhạc. Không có gì được ghi lại hoặc gửi đi bất cứ đâu.
- Bên ngoài Spotify (và Last.fm, nếu bạn kết nối nó), Sóng Nhạc chỉ liên hệ với cơ sở dữ liệu âm nhạc công cộng: LRCLIB (lời bài hát), MusicBrainz và Wikipedia (thông tin nghệ sĩ) và Deezer (nghệ sĩ liên quan). Nó chỉ gửi cho họ tên bài hát hoặc nghệ sĩ.
- Ở chế độ YouTube Music, Sóng Nhạc phát qua trang web riêng của YouTube Music trong một cửa sổ ẩn, đăng nhập bằng tài khoản Google của bạn (nếu bạn đăng nhập). Lời bài hát ở đó cũng đến từ một dịch vụ lời bài hát công cộng, được tra cứu bằng ID YouTube của bài hát.
- Ở chế độ SoundCloud, Sóng Nhạc yêu cầu chính API web của SoundCloud (với việc sử dụng trang web công khai của client ID SoundCloud) và phát các liên kết luồng riêng của SoundCloud. Mã thông báo SoundCloud của bạn, nếu bạn thêm mã thông báo, sẽ được lưu trên PC của bạn và chỉ được gửi tới SoundCloud.
- Hoạt động Discord chỉ được gửi tới ứng dụng Discord trên PC của bạn (kết nối cục bộ của nó) và chỉ khi ứng dụng này bật và có nội dung nào đó đang phát.
- Last.fm, chỉ khi bạn kết nối nó: bài hát, nghệ sĩ, album, thời lượng và thời gian bạn phát nó, được gửi tới Last.fm bằng thông tin đăng nhập Last.fm của bạn. Khóa API Last.fm và thông tin đăng nhập vẫn còn trên PC của bạn.
- Các bài hát trong danh sách phát Spotify của người khác đến từ trang trình phát nhúng công khai của Spotify (open.spotify.com/embed); không có gì về bạn được gửi cùng với nó.
- Spotify Đăng nhập miễn phí trên open.spotify.com trong cửa sổ Sóng Nhạc ẩn, bằng trang đăng nhập của chính Spotify (Sóng Nhạc không bao giờ nhìn thấy mật khẩu của bạn). Thư viện của bạn sẽ được đọc ở đó và mỗi bài hát sẽ được tra cứu trên YouTube Music theo tiêu đề và nghệ sĩ.
- Trình phát cục bộ chỉ đọc các thư mục và tệp bạn chọn và không đưa ra yêu cầu nào cả (lời bài hát chỉ quay lại LRCLIB khi một bài hát không có `.lrc` hoặc lời bài hát riêng).
- Plex giao tiếp với máy chủ của riêng bạn và với plex.tv để bạn đăng nhập và tìm thấy nó. Sóng Nhạc không bao giờ nhìn thấy mật khẩu của bạn: chỉ địa chỉ máy chủ, tên của bạn và mã thông báo đăng nhập mới được lưu, mã hóa bằng biện pháp bảo vệ riêng của hệ thống của bạn.
- Pandora chỉ giao tiếp với Pandora (tuner.pandora.com và các liên kết bài hát của nó), thông qua cùng một API mà ứng dụng Android của Pandora sử dụng, giống như các trình phát Pandora nguồn mở như pianobar. Email và mật khẩu của bạn chỉ được giữ bằng khóa hệ thống và chỉ được gửi đến Pandora.
- Chế độ TuneIn yêu cầu máy chủ của TuneIn cung cấp các đài phát và podcast (nội dung bạn duyệt, tìm kiếm và phát), sau đó phát luồng riêng của đài đó. Mục yêu thích của bạn vẫn còn trên PC của bạn.
- Radio yêu cầu các máy chủ công cộng của Radio Browser tìm các đài (nội dung bạn tìm kiếm và ID của đài khi bạn phát), sau đó phát luồng riêng của đài đó. Các đài yêu thích của bạn vẫn ở trên PC của bạn.
- Navidrome chỉ nói chuyện với máy chủ bạn nhập. Mật khẩu của bạn không bao giờ được lưu: chỉ có máy chủ, tên người dùng và mã thông báo đăng nhập (muối + hàm băm), được mã hóa bằng biện pháp bảo vệ của chính Windows.
- Nhận xét bài hát được đọc từ trang YouTube hoặc SoundCloud của bài hát đang phát. Lượt thích và bài đăng chỉ được gửi khi bạn nhấn chúng bằng tài khoản của chính bạn.
- Bản tải xuống: bản đầu tiên lấy yt-dlp và ffmpeg từ các bản phát hành GitHub chính thức của họ; các bài hát sẽ đến từ YouTube Music hoặc SoundCloud.

## Xây dựng từ nguồn

Cần Node.js và tài khoản [castLabs EVS](https://github.com/castlabs/electron-releases/wiki/EVS) miễn phí để ký VMP cho bản Windows có hỗ trợ phát nhạc Spotify Premium. Xem [hướng dẫn ký bản dựng](docs/SIGNING.md).

```powershell
npm install
node node_modules/electron/install.js
node build.js                                                      # release\songnhac\songnhac.exe
powershell -ExecutionPolicy Bypass -File installer\build-msi.ps1   # dist\songnhac-<version>.msi (needs WiX 3 in tools\wix3)
```

- `npm start` chạy ứng dụng trực tiếp từ thư mục nguồn.
- `node build.js --portable` tạo [bản di động](#portable-mode); `--skip-vmp` bỏ qua bước ký VMP.
- `powershell -ExecutionPolicy Bypass -File publish.ps1 -NotesFile notes.md` xuất bản bản phát hành trong một bước. Nó nâng cấp phiên bản, xây dựng exe và MSI, ghi dấu vân tay `.sha256` của MSI, đẩy và tạo bản phát hành GitHub chứa các bản cập nhật đã cài đặt từ đó.
- **Build Windows MSI** (Hành động > Chạy quy trình làm việc) xây dựng exe, MSI và `.sha256` của nó. Đánh dấu **release** để xuất bản chúng dưới dạng bản phát hành GitHub của phiên bản trong `package.json` (một phiên bản mới, được ký tên, từ `main`; các ghi chú đến từ `notes.md` nếu nó đặt tên cho phiên bản đó). Nếu không có bí mật EVS (xem Mac và Linux bên dưới), bản dựng sẽ không được ký, vì vậy Spotify sẽ không phát trong đó.
- Đặt `SONGNHAC_DEBUG=1` để mở gỡ lỗi từ xa trên cổng 9229.

**Mac và Linux:** GitHub Actions xây dựng chúng (Actions > **Build Mac & Linux** > Run Workflow). Đánh dấu **Đồng thời xuất bản GitHub Release** để thêm các tệp `.deb` và AppImage (và các tệp `.dmg`, nếu bạn cũng đánh dấu **Build cho Mac **) vào bản phát hành của phiên bản này. Để Spotify có thể chơi trên máy Mac, hãy thêm tài khoản castLabs EVS làm kho lưu trữ bí mật `EVS_ACCOUNT_NAME` và `EVS_PASSWD`. Trên máy Mac hoặc Linux, bạn cũng có thể xây dựng cục bộ:

```bash
npm ci
npx electron-builder@26.18.0 --linux   # Kết quả nằm trong dist/
# Trên máy Mac, chạy trong Terminal để ký bản dựng cho Spotify bằng tài khoản castLabs (xem docs/SIGNING.md)
VMP_SIGN=1 PYTHON=~/.evs/bin/python npx electron-builder@26.18.0 --mac --publish never
```

Bản dựng máy Mac cục bộ cũng cần có trình trợ giúp trò chuyện bằng giọng nói được xây dựng một lần (quy trình làm việc tự thực hiện việc này):

```bash
for a in arm64 x86_64; do swiftc -O -target $a-apple-macos14.4 helpers/voice.swift -o voice-$a; done
lipo -create voice-arm64 voice-x86_64 -output helpers/voice-mac && rm voice-arm64 voice-x86_64
```

**Đóng gói Sóng Nhạc dành cho bản phân phối Linux:** đặt một tệp trống có tên `package-manager` bên cạnh `main.js` (trong `resources/app`). Sóng Nhạc sau đó để lại các bản cập nhật cho trình quản lý gói: nó không kiểm tra GitHub để tìm phiên bản mới và Cài đặt cho biết như vậy.

**Bố cục dự án**

| Đường dẫn | Vai trò |
|---|---|
| `main.js` | Quy trình chính của Electron: windows, máy chủ cục bộ tích hợp trên `127.0.0.1:8888`, các nút trên thanh tác vụ |
| `preload.js` | Cầu nối giữa trang và Windows |
| `app.js` | Trình phát: đăng nhập Spotify (PKCE), phát lại, thư viện, hàng đợi yêu cầu, bản sao đã lưu |
| `ytm.js` | YouTube Music và SoundCloud: bộ chọn dịch vụ, chủ đề màu sắc, thư viện, tìm kiếm, Khám phá và trình phát (SoundCloud dùng hls.js trong `vendor/`) |
| `ytm-bridge.js`, `ytm-preload.js` | Chạy bên trong cửa sổ YouTube Music ẩn: điều khiển trình phát, API riêng của YouTube Music, loại bỏ quảng cáo |
| `spf.js`, `spw-preload.js` | Spotify Miễn phí: thư viện thông qua phiên web ẩn open.spotify.com, âm thanh từ YouTube Music |
| `local.js`, `local-tags.js` | Trình phát cục bộ: Nhạc của tôi, phát lại các tệp của bạn và trình đọc thẻ / bìa / lời bài hát |
| `navidrome.js`, `navidrome-main.js` | Navidrome: phía người chơi và khách hàng cận âm trong quy trình chính |
| `plex.js`, `plex-main.js` | Plex: phía người chơi và khách hàng Plex trong quy trình chính |
| `pandora.js`, `pandora-main.js` | Pandora: các đài trong trình phát và API JSON của Pandora (đăng nhập, Blowfish, danh sách phát) trong quy trình chính |
| `tunein.js`, `tunein-main.js` | TuneIn: các đài và podcast trong trình phát và thư mục của TuneIn trong quy trình chính |
| `radio.js`, `radio-main.js` | Radio: các đài trong trình phát và ứng dụng khách Trình duyệt Radio trong quy trình chính |
| `api.js`, `api-main.js` | API cục bộ: câu trả lời của người chơi và máy chủ trên `127.0.0.1:8889` |
| `mcp-main.js` | API cục bộ dành cho tác nhân AI: máy chủ MCP trên `127.0.0.1:8889/mcp` và các thiết lập mà nó sao chép |
| `i18n.js`, `locales/` | Các ngôn ngữ ([cách thêm một](#languages-and-translations)) |
| `eq-frame.js` | Bộ chỉnh âm và đầu ra âm thanh, bên trong trình phát tạo ra âm thanh |
| `versions.js` | Lịch sử phiên bản trong cửa sổ Giới thiệu |
| `skins/` | Các giao diện tích hợp và tín dụng của chúng |
| `chat.js` | Bình luận bài hát theo phong cách IRC (SoundCloud và YouTube Music) |
| `downloads.js`, `import-dl.js` | Tải xuống (yt-dlp và ffmpeg) và nhập danh sách phát |
| `index.html`, `style.css` | Windows và chủ đề |
| `windows-audio.js` | Windows: cân bằng trái/phải, giảm nhạc khi ai đó nói chuyện (thông qua [koffi](https://koffi.dev)) |
| `skin.js` | Da Winamp cổ điển (.wsz): đọc chúng và chỉnh sửa mọi cửa sổ |
| `link-watch.js` | Thông báo link nhạc bị sao chép |
| `search-commands.js` | Lệnh tìm kiếm (`artist:"Name"`, `year:1994`...) trong mọi dịch vụ |
| `installer/` | WiX định nghĩa và tập lệnh xây dựng |
| `electron-builder.yml`, `scripts/vmp-sign.js` | Đóng gói Mac và Linux cũng như ký kết castLabs cho Mac ([docs/SIGNING.md](docs/SIGNING.md)) |
| `.github/workflows/` | Các bản dựng Hành động GitHub: Windows MSI, Mac và Linux |
| `mac-linux.js`, `helpers/voice.swift` | Phiên bản Mac và Linux của những gì `windows-audio.js` và sổ đăng ký thực hiện trên Windows |
| `scripts/smoke-test.js`, `scripts/feature-test.js` | Khởi động bản dựng Mac và Linux trên GitHub và thử các tính năng của chúng |
| `icons/` | Các biểu tượng ứng dụng và tập lệnh tạo nên chúng |

## Tín dụng

Electron ([castLabs build with Widevine](https://github.com/castlabs/electron-releases), MIT), [Butterchurn](https://github.com/jberg/butterchurn) và Butterchurn cài sẵn (MIT), [hls.js](https://github.com/video-dev/hls.js) (Apache 2.0), [koffi](https://koffi.dev) (MIT), [LRCLIB](https://lrclib.net), [MusicBrainz](https://musicbrainz.org), Wikipedia, Deezer API, [Radio Browser](https://www.radio-browser.info/), [API Last.fm](https://www.last.fm/api). Các bản tải xuống sử dụng [yt-dlp](https://github.com/yt-dlp/yt-dlp) (Không được cấp phép) và [FFmpeg](https://ffmpeg.org) (GPL), được tải xuống trong lần sử dụng đầu tiên và không được gửi cùng với Sóng Nhạc.

Giao diện tích hợp: Cổ điển (mặc định) có bốn màu, Bento được phân loại theo [Victhor](https://victhor.deviantart.com/) và Nucleo NLog. Tất cả các quyền vẫn thuộc về tác giả của họ; xem [skins/CREDITS.txt](skins/CREDITS.txt).

Cảm ơn tất cả những người đã gửi pull request, bao gồm **noimhere3**, **brandonpierce**, **seegerd89**, **zubir2k**, **jasonkemm**, **ChrisNourse**, **guiserrao85**, **ktxed** và **yeager** (bản dịch tiếng Thụy Điển).

## Giấy phép

[MIT](LICENSE). Bạn có thể sử dụng, sửa đổi và chia sẻ phần mềm, miễn là giữ nguyên thông báo bản quyền và nội dung giấy phép.

Phần mềm này được cung cấp "nguyên trạng" và không có bất kỳ hình thức bảo hành nào.

<a id="languages-and-translations"></a>

## Ngôn ngữ và bản dịch

Sóng Nhạc mặc định dùng **Tiếng Việt**. Để đổi ngôn ngữ, mở **Cài đặt > Ngôn ngữ**. Ứng dụng ghi nhớ lựa chọn của bạn và áp dụng cả cho giao diện chính, khay hệ thống và thanh tác vụ. Tiếng Anh vẫn là ngôn ngữ nguồn và được dùng khi thiếu bản dịch.

Mỗi bản dịch là một đối tượng JSON trong `locales/<code>.json`. Khóa của nó là chuỗi nguồn tiếng Anh; các giá trị là văn bản được dịch. `@values` chứa các bản dịch cho văn bản động được chèn vào câu. Mục nhập `*|Songs` được áp dụng ở mọi nơi; một khóa như `Added __I18N_0__ song__I18N_1__ to the playlist window.#1=s` chỉ dịch một giá trị trong mẫu và phần giữ chỗ đó. `scripts/i18n-atoms.json` liệt kê các mục được yêu cầu. Để thêm ngôn ngữ, hãy thêm tên gốc và mã ngôn ngữ của ngôn ngữ đó vào `locales/languages.json`, tạo `locales/<code>.json` và dịch cả chuỗi thông thường và `@values`. Giữ phần giữ chỗ kiểu `__I18N_0__` chính xác như đã viết. Cả trình kết xuất và shell gốc đều tải danh mục đã chọn; một tệp ngôn ngữ bị thiếu hoặc mục nhập nguồn sẽ quay lại tiếng Anh. Ngôn ngữ hệ thống khu vực như `sv-SE` sử dụng `sv.json` khi không có danh mục `sv-se.json` nào được liệt kê.

`npm run i18n:check` kiểm tra phạm vi bao phủ của chuỗi nguồn, tệp ngôn ngữ, phần giữ chỗ nội suy và quy tắc tiếng Thụy Điển đối với ba chữ cái giống nhau liên tiếp khi có danh mục tiếng Thụy Điển. `python3 scripts/update-i18n-source.py` làm mới kho lưu trữ chuỗi nguồn sau khi văn bản giao diện người dùng thay đổi. Các văn bản mà nó không thể tự tìm thấy (tên được lưu trong danh sách, các câu được ghép lại thành từng mảnh) sẽ nằm trong `scripts/i18n-extra-strings.json`. Chạy nó sau khi thêm các chuỗi hiển thị, sau đó điền các khóa mới vào từng danh mục ngôn ngữ.
