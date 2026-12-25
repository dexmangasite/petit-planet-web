export const bill=[
['Tường Cơ Bản Vườn Đá',15,100],['Tường Cửa Vuông Vườn Đá',2,140],['Lan Can Thấp Vườn Đá',16,40],['Hàng Rào Đá Thấp Tự Nhiên',18,40],['Hàng Rào Gạch Đá Cát Vàng',3,20],['Vách Gỗ Đậm Điền Viên',4,50],['Hòn Non Bộ Vườn Đá',1,700],['Đá Rêu Xanh Vườn Đá',1,380],['Hồ Tĩnh Vườn Đá',2,520],['Bàn Đá Thưởng Vườn Đá',2,460],['Thuyền Con Nhàn Nhã',1,620],['Đèn Sen Vuông Nhàn Nhã',1,480],['Ô Che Nắng Nhàn Nhã',1,420],
['Bậc Đá Hoài Cổ',2],['Cầu Gỗ Tếch Sân Vườn',1],['Sofa Dài Bóng Sen',3],['Kệ Bóng Sen Mờ',5],['Giá Tranh Bóng Sen',3],['Bình Phong Bóng Sen',2],['Đèn Sàn Bóng Sen',1],['Bàn Trà Bóng Sen',1],['Thảm Bóng Sen Mờ',2],['Sofa Đôi Cỏ Láng',2],['Bàn Gỗ Vuông Vàng',3],['Tủ Sách Phòng Đọc',2],['Ghế Tre Bội Thu',1],['Bụi Cỏ Ý Xuân',3],['Chậu Adonis Băng',2],['Chậu Huệ Tây',1],['Chậu Bách Hợp',1],
['Đình Mai Trăng Soi Hạc Đậu',1,390,'Giá Truyền Dịch Y Tế'],['Guồng Nước Suối Lặng Nghe',1,440,'Giếng Nước Bát Giác Nhàn Nhã'],['Đài Phun Nước Duyên Dáng',1,440,'Hồ Xanh Rừng Ngõ Nhỏ'],['Đá Tiếng Vọng Miền Hoa Nở',1,380,'Đá Rêu Xanh Vườn Đá'],['Đèn Sàn Kính Màu',1,480,'Đèn Đường Nhàn Nhã'],['Đá Tiên Hạc Ngự Mai',1,380,'Đá Rêu Xanh Vườn Đá'],['Giá Tranh Trăng Soi Hạc Tiên',1,620,'Giá Tranh Ngắm Sen Nhàn Nhã'],['Lư Hương Hiệp Khách',1,300,'Bếp Đun Trà Nhàn Nhã'],['Bộ Ấm Trà Cúc Trắng',1,210,'Bộ Ấm Trà Sứ Trắng Tuyết'],['Bể Sinh Thái',1,310,'Chậu Ngắm Sen Nhàn Nhã']]
export function height(x,y){
 if(y===1)return x>=4&&x<=9?2:0
 if(y<=3&&x>=10&&x<=16)return 3
 if(y===2&&x>=4&&x<=9)return 2
 if(y>=5&&y<=14&&x>=2&&x<=10||y>=4&&y<=11&&x>=10&&x<=16)return 2
 if(y<4)return +(x>=2&&x<=9)
 if(y<=10)return +(x<=16)
 if(y===14&&x===1)return 0
 return +(y<=18||y<=20&&x>=10)
}
export const heights=Array.from({length:26},(_,j)=>Array.from({length:19},(_,i)=>height(i+1,j+1)))
export function water(x,y){
 if(y===26&&x>=5&&x<=7||y>=19&&y<=25&&x>=5&&x<=(y<21?9:10))return 1
 if(y===18&&x>=4&&x<=8||y===17&&x>=3&&x<=8||y>=15&&y<=16&&x>=3&&x<=5)return 2
 if(y>=18&&y<=19&&x>=11&&x<=13)return 3
 if(y===14&&x===5||y===11&&x>=5&&x<=6||y>=12&&y<=13&&x>=4&&x<=7)return 4
 return 0
}
