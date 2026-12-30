# Bản đồ Petit Planet

[Mở ứng dụng web](https://dexmangasite.github.io/petit-planet-web/?new) · [Vườn Thanh Khê](https://dexmangasite.github.io/petit-planet-web/?map=thanhkhe) · [illusionn](https://dexmangasite.github.io/petit-planet-web/?map=illusionn)

Công cụ bố trí 3D do người hâm mộ xây dựng. Các mô hình dùng để ước tính bố cục. Mở **Dự án → Cài ứng dụng** để thêm vào thiết bị. Cần kết nối mạng để nạp tài nguyên lần đầu và xem ảnh MuMu. Bản lưu ở địa chỉ localhost và trang GitHub Pages tách biệt. Dùng **Dự án → Xuất bố trí JSON** trên máy cũ, sau đó **Mở bố trí JSON** ở web mới.

## [Phố hoa Harumi](https://dexmangasite.github.io/petit-planet-web/?map=harumi)

Chọn **Bản đồ mới → Phố hoa Harumi** để tạo một bản riêng. Trên lưới 64 × 64, đường từ cổng nam đi qua vườn hoa, nông trại, kênh nước, sân café và bốn nhà hàng xóm đến nhà chính. Mở **Tham quan** để đến từng sân. Hai hồ trên đồi nằm cạnh vườn trà và đình nhỏ.

[Thống kê vật phẩm](https://dexmangasite.github.io/petit-planet-web/?map=harumi&counts) ban đầu gồm 5 nhà và 812 món. Chọn **Vật phẩm** trên thanh công cụ để tìm theo tên, lọc theo nhóm hoặc cao độ và xuất CSV. Bấm tên để xem tọa độ hoặc bấm ↗ để đến vị trí. Số ô mặt nền được tính riêng. Thống kê chỉ gồm những món đã đặt, kể cả khi đang ẩn cây hoặc tầng.

Bản đồ dùng các cao độ 0, 2 và 4. Mỗi bậc thang nối hai mức cách nhau 2 đơn vị. Khi kiểm tra đường đi, vật phẩm có diện tích chiếm chỗ được coi là vật cản, trừ cầu và cầu thang. Dùng `node build-harumi.mjs --check` để kiểm tra bản lưu. Bỏ `--check` để tạo lại riêng `Pho-Hoa-Harumi.json`.

Chạy `npm ci`, `npm run build`, `npm run lint`, `npm run typecheck` và `npm test`. ESLint kiểm tra mã nguồn JS. TypeScript kiểm tra mã JS của trình tạo Harumi, thống kê và đăng ký bản đồ cùng các phụ thuộc được nhập.

## Chạy trên máy

Giải nén cả thư mục. Trên máy đã cài Node.js, nhấp đúp **Mo web.cmd**. Giữ cửa sổ máy chủ mở. Mở [Bản đồ mới](http://127.0.0.1:4783/?new) hoặc dùng nút trên cùng. Mỗi lần chọn mẫu sẽ mở một bản mới ở thẻ khác. Nhấn **Lưu** để đưa bản mới vào mục **Bản đã lưu trên máy** của trình duyệt đó.

## [illusionn](http://127.0.0.1:4783/?map=illusionn)

Khung đầu 168 × 90 ô, 625 vị trí gồm 5 nhà ở. Ảnh minimap ghép và các góc nhìn trong game là cơ sở để ước lượng bố cục. Bốn mức địa hình 0, 2, 4, 6 là quy ước của bản dựng. Chủ nhà, mẫu 3D và chi tiết cây, hoa, vật phẩm có thể khác trong game.

- **Minimap** có 18 mốc. Màu xanh đánh dấu khu đã xem trong game. Màu nâu chỉ khu dựa trên ảnh thu nhỏ. Chạm mốc hoặc ảnh để phóng đến vị trí tương ứng. Bấm **Toàn cảnh** để trở về.
- Nền đỏ sẫm là khu chưa xác định. Dùng **Đất & nước → Tô mặt nền** để thay bằng tuyết, cát, đất trồng hay đường đi, hoặc đánh dấu lại **Chưa xác định**.
- **＋ Mở rộng** thêm ô ở một hoặc nhiều phía và giữ các vị trí cũ. Có thể hoàn tác, làm lại và lưu. Kích thước thực tế phụ thuộc bộ nhớ máy. Với bản lớn nên xuất tệp qua **Dự án → Xuất bố trí JSON**.
- Tệp `illusionn.json` chứa `width`, `depth`, `levels`, `surface`, `items`, `houses` và `origin`. Chỉ số ô bắt đầu ở 0 theo hàng, giao diện hiển thị từ 1. `surface=16` đánh dấu ô chưa xác định. `origin.x` và `origin.z` ghi phần đã mở rộng về tây và bắc để căn lại ảnh gốc. `illusionn-inventory.json` thống kê số lượng của bản đầu.

## Nhà Heyu

Bốn tầng 19 × 26 dựa trên 14 ảnh bạn cung cấp. Thiết kế iiYaovo, phân tích syaorandesu. Xem ảnh trong **Bản vẽ**. Độ cao 0–3 lấy theo từng ô trên sơ đồ. Guồng nước đặt trong khoảng 3 × 3 theo bản vẽ tầng 1. Diện mạo, chi tiết, phụ kiện, cây và vị trí đồ trang trí là ước lượng theo ảnh.

- Kéo để xoay, cuộn để phóng, kéo chuột phải để dịch. Nút tầng hiển thị đến tầng đó. Chọn biểu tượng cây để đổi độ che phủ và biểu tượng lưới để kiểm tra nửa ô.
- Chọn vật trên đảo để xem tên. Dùng mũi tên để dịch 0,5 ô hoặc nút xoay để xoay 90°. Tránh đặt chồng lên vật khác vì mẫu này không kiểm tra va chạm. Nhà, địa hình, cây, cầu và bậc thang cố định. Đồ trên bàn đi cùng bàn.
- **Vật phẩm** cho phép tìm các món trong cảnh. Số lượng gồm 67 món mua, 35 món tự chế và 10 món đặc biệt. Tích đồ thay chỉ cập nhật dự toán từ 7.960 tới 11.910 Dough theo ảnh.
- **Tải về** có mô hình mẫu, GLB đã chỉnh, ảnh PNG và JSON mặt bằng gốc. Trong manifest.json, heights và water dùng thứ tự hàng rồi cột, bắt đầu từ 0. Tọa độ x và z là tâm neo tính từ góc trái phía sau. Trục z tương ứng chiều Y trên bản vẽ.

## Vườn mẫu và Đảo trống

Trong **Bản đồ mới**, nhập hai cạnh nguyên từ 16 ô trở lên, tùy bộ nhớ trình duyệt. Kiểm tra tổng số ô rồi bấm **＋ New**. Mỗi đảo có một bản lưu độc lập. Bản JSON cũ mặc định là 16 × 16.

Chọn **Đất & nước** rồi kéo để vẽ sông theo địa hình hoặc tạo hồ bằng cọ tròn. Mặt hồ lấy độ cao của ô đầu tiên. Nước chênh tầng tạo thác. Tô đất hoặc cỏ để lấp nước. Cọ nước bỏ qua đồ trên cạn. Có thể đặt cầu trên sông nếu các ô có cùng tầng. Dùng cọ **Gò đất** để đắp đồi, **Nâng**, **Hạ**, **San bằng** hoặc **Đặt tầng** để chỉnh từ −2 tới +4 ô, mỗi bước ½ ô. Các ô dưới một công trình đổi độ cao cùng nhau. Giữ Alt để xoay, Shift để dịch. Ctrl+Z hoàn tác một nét và Ctrl+Y làm lại. **Lưu** giữ vật phẩm, địa hình và kích thước. **Dự án** cho phép xuất hoặc mở JSON.

Bấm ảnh để đặt vật, R để xoay, Enter để xác nhận, Esc để hủy. Nhấp chuột phải vào vật hoặc thẻ trong kho để xem ảnh, tên và số lượng đã đặt. Bấm tên để xem chi tiết và các vị trí.

## Tiệm tạp hóa phố cũ

Chọn tiệm trong **Bản đồ mới** để chỉnh 17 vật phẩm (15 loại) và xem hai ảnh tham khảo đã cung cấp. Bấm chọn vật, dùng mũi tên để dịch ⅛ ô, xoay hoặc đặt lại. Mẫu dựng theo ảnh, diện tích 4 × 4 ô ước tính. Kích thước trong danh mục MuMu có thể khác. Chọn **Dự án** trong đảo trống hoặc vườn mẫu để đặt nguyên tiệm mặc định dưới dạng một khối. Chỉnh sửa từng món trong mẫu tiệm riêng.

## Kho MuMu

Kho có 1.106 mã nội thất và 270 mục thực vật từ [MuMu](https://mumu-petitplanet.com/vi/furniture/), [nguyên liệu](https://mumu-petitplanet.com/vi/islands/materials/) và [trồng trọt](https://mumu-petitplanet.com/vi/planting/). Trong đó có 24 mục tự nhiên, 93 màu hoa, 85 dạng cây trồng, 68 màu Vua. Ảnh đối chiếu tải trực tuyến. Mẫu 3D chạy cục bộ. 90 mẫu nội thất được dựng riêng, 1.016 mẫu theo loại. Đã thay toàn bộ 201 khối giữ chỗ bằng mô hình có hình dạng theo công dụng. 482 kích thước tham khảo từ tên trùng trên [Petit Planet Life](https://petitplanet.life/vi/furniture/). Dấu ~ chỉ kích thước ước tính. Các mẫu 3D là bản minh họa để bố trí.

## Mã nguồn

Web đã được đóng gói sẵn. Nếu muốn biên dịch lại, chạy npm install rồi npm run build. Lệnh node build-heyu.mjs dựng lại models/heyu.glb và manifest.json, npm test kiểm tra dữ liệu.

## Hai mẫu đảo 64 × 64

Trong **Bản đồ mới**, chọn thẻ **Tiệm bên thác** hoặc **Vườn Thanh Khê** bên dưới Nhà Heyu. Thẻ luôn mở bản sao độc lập. Nút **Lưu** chỉ lưu thay đổi của bản đang mở. Bản gốc vẫn có trong danh sách mẫu.

- **Tiệm bên thác** dùng bản xuất Tiem-ben-thac.json từ đảo có sẵn.
- **Vườn Thanh Khê** dùng Vuon-Thanh-Khe.json. Xem Thanh-Khe.md để biết diện tích từng khu, quy tắc tọa độ và số lượng từng tài nguyên. Lệnh `node build-thanhkhe.mjs` dựng lại JSON, thống kê và kiểm tra kết nối đường đi trước khi đóng gói bằng `npm run build`.


## Nhà ở

Chọn **Nhà ở** để xem ba cấp nhà chính và chín nhà hàng xóm. Bấm tên để xem kích thước và nguồn tham khảo. Bấm ảnh nhà đã xây để đến vị trí đó. Dùng **Đổi nhà** để thay cấp nhà chính. Xoay bằng R, xác nhận bằng Enter hoặc hủy bằng Esc. Mỗi chủ nhà chỉ có một căn trên đảo. Cần để trống 2 × 1 ô bằng phẳng trước cửa.

**Vườn Thanh Khê** có sẵn Bright Cottage và nhà của Yunguo, Manna, Heyu, Tika. Nút **Sân nhà** đưa góc nhìn về sân chính. Dùng **Tầng 1–3** để xem địa hình tới từng độ cao, **Cây** để ẩn hoặc hiện cây lớn, **Toàn cảnh** để trở lại góc nhìn chung.

Mỗi tệp JSON lưu nhà ở trong mảng `houses` riêng. Mô hình ngoại thất được dựng theo ảnh tham khảo. Diện tích bên trong, giá và điều kiện mở khóa chỉ dùng để tra cứu.


## Đối chiếu hình ảnh và mô hình

Chọn **Đối chiếu** trong illusionn để xem ảnh MuMu bên cạnh hình kết xuất 3D của 83 mã đang dùng. Trong 625 vị trí có 615 lượt đặt tài nguyên từ kho, 5 nhà ở và 5 mốc kiến trúc. 90 vị trí bổ sung là ước đoán cho các cụm trang trí và cây hoa. Chọn **Trang trí ước tính** để lọc riêng. Trong kho, nhấn tên bất kỳ để so ảnh hoặc nhấn biểu tượng mắt sau khi chọn vật để xoay mô hình. Nút **Về giữa** trả góc đối chiếu ban đầu.

Hai đợt đã dựng lại tổng cộng 420 mẫu nội thất và 270 mẫu thực vật, gồm toàn bộ 83 mã của bản dựng illusionn. Ảnh gốc trên MuMu vẫn được ghi riêng với ảnh kết xuất cục bộ.

[Xem 653 mẫu mới](https://dexmangasite.github.io/petit-planet-web/?map=bietvien&shelf=latest) hoặc chọn **Nội thất → Bộ lọc → Mới dựng · 653 món**. Bấm tên vật phẩm để xem ảnh và mô hình. Kho chung gồm các mô hình dựng theo nhóm và chi tiết riêng từng món. Họa tiết, tranh và phần khuất được minh họa gần đúng. Có 294 mẫu lấy kích thước ô từ danh mục và 359 mẫu giữ diện tích ước tính của ứng dụng. Chiều cao là ước tính. Các cảnh trưng bày Heyu và tiệm phố cổ dùng tệp riêng.

- Trên các bản đồ dùng kho chung, 13 món trang trí đặt sàn như xe đẩy và giỏ mây nay chiếm chỗ như đồ nội thất. Các bản lưu cũ giữ tọa độ cũ, kể cả nếu từng xếp đồ chồng lên nhau.
- Chạy `node build-collection.mjs --dry` để kiểm tra hình học hoặc `node build-collection.mjs` sau các bước dựng thư viện để tạo lại tệp GLB và ảnh thu nhỏ. Cần Node.js, các gói phụ thuộc của dự án và Python có Pillow.

[Xem 57 mẫu Heyu](https://dexmangasite.github.io/petit-planet-web/?map=bietvien&shelf=heyu) hoặc chọn **Nội thất → Bộ lọc → Bộ Heyu · 57 món**. Mẫu 3D được dựng lại theo 14 ảnh và bản vẽ Heyu. Các kích thước thiếu dữ liệu là ước tính.

- Một đơn vị chiều cao trong `levels` bằng nửa ô. Từ tầng 1 lên tầng 2 là hai lần nâng. Tọa độ trong JSON bắt đầu từ 0 và vị trí đặt đồ có bước 0,5 ô.
- Khi chọn cầu gỗ tếch, bậc đá hoài cổ, đình Mai, guồng nước hoặc thuyền con, ứng dụng mặc định dùng tỷ lệ Heyu cho món mới. Dùng nút **Đổi sang cỡ kho** nếu sân hẹp. Phiên bản này lưu thêm `fit: "heyu"`. Mẫu cũ giữ nguyên diện tích nếu chưa đổi. Cầu dài 7 ô vượt 6 ô nước. Bậc thang dài 3 ô có nửa ô trên bậc cao. Quy tắc đặt hai đầu cầu và đầu cao của dốc được đối chiếu với [hướng dẫn MuMu](https://mumu-petitplanet.com/vi/guide/tips/).
- Đặt ấm trà cúc trắng, lư hương hoặc chậu hoa đúng giữa bàn đá, bàn gỗ vuông hoặc bàn trà Bóng Sen. Đồ trên bàn đi theo khi di chuyển bàn. Xóa bàn sẽ để món đó trên đất.
- Để cập nhật mô hình, chạy `node build-heyu.mjs` rồi `node build-heyu-library.mjs`, sau đó chạy `npm run build` và `npm test`.

[Mở bộ trang trí trước](http://127.0.0.1:4783/?map=illusionn&shelf=previous) hoặc chọn **Nội thất → Bộ lọc → Bộ trang trí · 222 món**. Chọn tên món để xem cặp ảnh. Nhóm này gồm 201 mẫu thay khối giữ chỗ, 11 biển báo và 10 cây cảnh trước đây trùng hình. Các mẫu mới được thiết kế theo tên, đặc điểm loại vật phẩm, bảng màu và kích thước lưu trong kho. Chưa kiểm chứng độ tương đồng 90% với từng ảnh MuMu.

- [Cổng Vòm Hoa Hướng Dương](http://127.0.0.1:4783/?map=illusionn&preview=f3848) dùng mẫu 3 × 1. [Đèn Soda Pop-Pop](http://127.0.0.1:4783/?map=illusionn&preview=f4674) dùng mẫu 1 × 1.
- Lệnh `python check-outlines.py` dùng NumPy và Pillow để so vùng hình chiếu của hai mẫu với đường bao đánh dấu thủ công trên ảnh tham chiếu. Hai vùng được căn giữa và thu phóng theo cạnh dài, sau đó tính diện tích giao chia diện tích hợp (IoU). Đây là phép kiểm tra gần đúng do đường viền được vẽ tay và dùng để chỉnh chính hai mẫu này. Không thể suy ra độ giống ở mặt sau, màu sắc hoặc toàn kho.
- Để dựng lại dữ liệu cần cài các thư viện của dự án và Pillow. Chạy `node build-models.mjs`, `node build-decor.mjs`, `node build-illusionn.mjs`, `npm run build`, `node check.mjs` trong thư mục plan. Bản đóng gói có sẵn mô hình và mã trang web đã biên dịch.
