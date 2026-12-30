# Vườn Thanh Khê

Bản đồ 64 × 64 ô. Từ sân viện có thể theo bậc đá qua quảng trường, xuống hồ và đi qua hai cầu tới đình giữa nước. Hai lối ven hồ nối vườn hoa ở phía tây với ruộng bên mương phía đông. Tường, lan can thấp và hàng trúc tạo khoảng riêng cho sân. [Nhà chính Bright Cottage](https://game8.co/games/Petit-Planet/archives/641243) dùng 7 × 4 ô. [Nhà hàng xóm](https://game8.co/games/Petit-Planet/archives/648192) của Yunguo, Manna, Heyu và Tika dùng 5 × 4 ô mỗi căn. Mô hình ngoại thất phỏng theo hai bảng ảnh Game8 được cung cấp. Mỗi cửa có lối trống 2 × 1 ô.

| Khu quy hoạch | Ô | Tỷ lệ |
| --- | ---: | ---: |
| Vườn trúc | 304 | 7,4% |
| Xóm nhỏ và quảng trường | 1128 | 27,5% |
| Sân viện trên đồi | 498 | 12,2% |
| Vườn cây ăn quả | 304 | 7,4% |
| Vườn hoa | 578 | 14,1% |
| Hồ và đường ven nước | 768 | 18,8% |
| Ruộng vườn | 516 | 12,6% |

Đất cao +2 ô có 498 ô, đất trung +1 ô có 1736 ô, đất thấp 0 có 1862 ô. Diện tích mỗi khu đã gồm đường và mặt nước bên trong. Tổng cộng 420 ô nước, 908 ô giao thông kể cả cầu và bậc thang. Bốn cầu, sáu thang, năm hiên nhà đều thông với quảng trường.

## Dữ liệu

Mở **Bản đồ mới → Vườn Thanh Khê** hoặc vào **Dự án → Mở bố trí JSON** và chọn Vuon-Thanh-Khe.json. Hai mảng levels và surface đều có 4.096 phần tử theo hàng. Tại ô (x, z) tính từ 0 ở góc trái phía sau, chỉ số là 64 × z + x. Mỗi đơn vị trong levels là nửa ô chiều cao. Trong surface, 0 chỉ cỏ, 1 chỉ đất, 2 chỉ sông, 3 chỉ hồ. Nhà ở thuộc mảng houses. resident ghi chủ nhà và id chọn mẫu nhà trong housing.js. Mỗi phần tử items ghi id tài nguyên, x, z góc đầu và turn là số lần xoay 90°. Tầng của vật lấy từ ô đất bên dưới.

## Danh mục ngoài 5 nhà ở gồm 1168 vị trí, 67 mã có sẵn

| Tên | Mã kho | ID trong JSON | Số lượng |
| --- | --- | --- | ---: |
| Đường Đá Công Viên | f3659 | park-stone-path | 337 |
| Đường Đá Quảng Trường | f4134 | cobblestone-path | 92 |
| Hàng Rào Bụi Cây | f4798 | hedge-fence | 53 |
| Đèn Sàn Vườn Đá | f4971 | stone-garden-pagoda-lantern | 51 |
| Đá Rêu Xanh Vườn Đá | f4985 | stone-garden-mossy-rock | 45 |
| Thông Đón Khách | welcoming-pine | bot-welcoming-pine | 33 |
| Đèn Đường Nhàn Nhã | f4174 | mu-f4174-leisurely-pause-streetlamp | 32 |
| Cúc Dại Trắng | p5881 | bot-p5881 | 28 |
| Bụi Đỗ Quyên | azalea-bush | bot-azalea-bush | 27 |
| Tường Cơ Bản Vườn Đá | f4973 | mu-f4973-stone-garden-basic-wall | 25 |
| Cây Hoa Hexia | hexian-flower-tree | bot-hexian-flower-tree | 25 |
| Tre | bamboo | bot-bamboo | 24 |
| Cây Ngân Hạnh | ginkgo | bot-ginkgo | 21 |
| Bụi Dành Dành | gardenia-bush | bot-gardenia-bush | 21 |
| Bách Hợp Trắng | p5879 | bot-p5879 | 21 |
| Cây Lãnh Sam | fir | bot-fir | 18 |
| Ghế Dài Đôi Vườn Đá | f4967 | stone-garden-bench | 17 |
| Lan Can Thấp Vườn Đá | f4983 | stone-garden-balustrade | 16 |
| Cỏ Dại | wildgrass | bot-wildgrass | 16 |
| Cây Hoa Taffeh | taffean-flower-tree | bot-taffean-flower-tree | 14 |
| Hàng Rào Đá Thấp Tự Nhiên | f5253 | low-stone-fence | 13 |
| Thanh Anh Trắng | p5926 | bot-p5926 | 13 |
| Hoa Hướng Dương Vàng | p5910 | bot-p5910 | 13 |
| Lúa Nước | p454 | bot-p454 | 12 |
| Bụi Nam Thiên Trúc | heavenly-bamboo-shrub | bot-heavenly-bamboo-shrub | 11 |
| Bụi Cây | shrub | bot-shrub | 11 |
| Nguyệt Quý Hồng | p5882 | bot-p5882 | 10 |
| Hòn Non Bộ Vườn Đá | f4965 | stone-garden-rockery | 8 |
| Lúa Mì | p424 | bot-p424 | 8 |
| Ngô | p456 | bot-p456 | 8 |
| Cà Chua | p458 | bot-p458 | 8 |
| Cà Tím | p461 | bot-p461 | 8 |
| Thược Dược Nhỏ Hồng Nhạt | p5945 | bot-p5945 | 8 |
| Huệ Tây Trắng | p5917 | bot-p5917 | 8 |
| Bụi Cỏ Ý Xuân | f4437 | mu-f4437-spring-meadow-patch | 7 |
| Ghế Dài Công Viên | f3661 | park-bench | 6 |
| Đình Mai Trăng Soi Hạc Đậu | f4505 | mu-f4505-moonlit-crane-plum-pavilion | 6 |
| Cà Rốt | p460 | bot-p460 | 6 |
| Bắp Cải | p451 | bot-p451 | 6 |
| Thanh Anh Tím | p5925 | bot-p5925 | 6 |
| Thanh Anh Lam | p5924 | bot-p5924 | 6 |
| Adonis Băng Đào Sữa | p5981 | bot-p5981 | 6 |
| Hoa Hướng Dương Vàng Sữa | p5959 | bot-p5959 | 6 |
| Vách Gỗ Đậm Điền Viên | f4904 | rustic-darkwood-divider | 5 |
| Cây Mận | plum-tree | bot-plum-tree | 4 |
| Cây Xoài | mango-tree | bot-mango-tree | 4 |
| Cây Bơ | avocado-tree | bot-avocado-tree | 4 |
| Cây Táo | apple-tree | bot-apple-tree | 4 |
| Adonis Băng Đỏ | p5931 | bot-p5931 | 4 |
| Bậc Đá Công Viên | f3660 | park-stone-steps | 3 |
| Bậc Đá Hoài Cổ | f3911 | retro-block-stone-steps | 3 |
| Sofa Đôi Cỏ Láng | f3672 | mn-sun-loveseat | 2 |
| Cầu Gỗ Nhạt Sân Vườn | f4141 | lightwood-garden-bridge | 2 |
| Bình Phong Bóng Sen Mờ | f5394 | nelumbra-screen | 2 |
| Sofa Dài Bóng Sen Mờ | f5399 | nelumbra-sofa | 2 |
| Chậu Bách Hợp | f4951 | potted-lily | 2 |
| Hồ Tĩnh Vườn Đá | f4987 | stone-garden-pond | 2 |
| Bàn Đá Thường Vườn Đá | f4979 | stone-garden-table | 2 |
| Cối Xay Gió Đồng Lúa Mì | f5521 | wheatfield-windmill | 2 |
| Đá Tiên Hạc Ngự Mai | f3493 | mu-f3493-plum-perched-crane-rock | 2 |
| Chậu Adonis Băng | f3665 | mu-f3665-potted-winter-adonis | 2 |
| Đèn Sàn Kính Màu | f4152 | mu-f4152-stained-glass-floor-lamp | 2 |
| Bàn Gỗ Vuông Vàng Ấm | f4485 | maizeglow-wooden-square-table | 1 |
| Cầu Vòm Hoài Cổ | f3908 | retro-block-arch-bridge | 1 |
| Guồng Nước Suối Lặng Nghe | f5509 | windwhisper-creek-waterwheel | 1 |
| Cầu Năm Tháng Như Ý | f4074 | mu-f4074-everblest-bridge | 1 |
| Đài Phun Nước Duyên Dáng | f5516 | mu-f5516-fish-fountain | 1 |
