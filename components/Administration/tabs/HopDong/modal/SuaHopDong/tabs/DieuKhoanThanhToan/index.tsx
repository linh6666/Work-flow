"use client";

import React, { useEffect, useRef, useState } from 'react';
import {
  IconBolt,
  IconBold,
  IconItalic,
  IconUnderline,
  IconStrikethrough,
  IconListNumbers,
  IconList,
  IconAlignLeft,
  IconAlignCenter,
  IconAlignRight,
  IconHighlight,
  IconLink,
  IconClearFormatting,
} from '@tabler/icons-react';

interface DieuKhoanThanhToanTabProps {
  dieuKhoan?: string;
  setDieuKhoan?: (v: string) => void;
  thoiGianSanXuat?: number;
  setThoiGianSanXuat?: (v: number) => void;
  baoHanhThang?: number;
  setBaoHanhThang?: (v: number) => void;
  nghiemThuLan1?: string;
  setNghiemThuLan1?: (v: string) => void;
  nghiemThuCuoi?: string;
  setNghiemThuCuoi?: (v: string) => void;
  [key: string]: unknown;
}

const token = (name: string) =>
  `<span style="background:#d4a024;color:#fff;padding:1px 6px;border-radius:4px;font-weight:600;">{${name}}</span>`;

const h3 = (text: string) =>
  `<h3 style="font-size:15px;font-weight:700;color:#334e68;margin:14px 0 8px 0;">${text}</h3>`;

const subTitle = (text: string) =>
  `<p style="margin:8px 0 2px 0;font-weight:700;color:#1e293b;">${text}</p>`;

const p = (text: string) => `<p style="margin:3px 0;">${text}</p>`;

const DEFAULT_TERMS_HTML = [
  h3('ĐIỀU 1 - NỘI DUNG CÔNG VIỆC'),
  subTitle('1.1. Tên sản phẩm'),
  p(`MÔ HÌNH "${token('project_name')}" (Dưới đây gọi tắt là "mô hình")`),
  subTitle('1.2. Số lượng'),
  p('01'),
  subTitle('1.3. Tỉ lệ'),
  p(token('scale')),
  subTitle('1.4. Kích thước'),
  p(`${token('size')} MM`),
  subTitle('1.5. Chất liệu và màu sắc thể hiện'),
  p('Chất liệu công trình là sự kết hợp của các loại vật liệu: Sắt (khung), gỗ, mica, nhựa, kính, giấy, hệ thống ánh sáng và các vật liệu phụ trợ khác được thao tác thô sau đó hoàn thiện tạo màu bằng sơn hoặc vật liệu tạo màu. Mô hình được sản xuất theo hồ sơ mà Bên A cung cấp.'),
  subTitle('1.6. Thời gian sản xuất'),
  p(`Mô hình sẽ được sản xuất trong vòng ${token('production_days')} ngày làm việc (trừ ngày chủ nhật và ngày lễ) kể từ ngày Bên B nhận được tạm ứng từ Bên A theo quy định tại Điều 2 của hợp đồng này và Bên B nhận đầy đủ hồ sơ bản vẽ từ Bên A cung cấp theo quy định tại điều 1.7. Bên B sẽ gửi email xác nhận tiến độ cho bên A kể từ ngày nhận được tạm ứng và đầy đủ hồ sơ bản vẽ.`),
  p(`Dự kiến thời gian nghiệm thu lần 1: ngày thứ ${token('acceptance_day_1')} kể từ khi Bên B nhận được đầy đủ hồ sơ bản vẽ và tạm ứng.`),
  p(`Dự kiến thời gian nghiệm thu cuối cùng trước khi vận chuyển: ngày thứ ${token('acceptance_day_final')} kể từ khi Bên B nhận được đầy đủ hồ sơ bản vẽ và tạm ứng.`),
  subTitle('1.7. Hồ sơ bản vẽ để thực hiện sản xuất mô hình'),
  p('Trước khi bắt đầu triển khai sản xuất, Bên A sẽ gửi Hồ sơ bản vẽ cho Bên B bao gồm:'),
  p('a) Hồ sơ kiến trúc:'),
  p('a.1 Bản vẽ tổng mặt bằng kiến trúc cảnh quan của dự án bằng file AutoCAD 2D'),
  p('a.2 Bản vẽ mặt bằng công trình bằng file AutoCAD 2D'),
  p('a.3 Bản vẽ mặt đứng công trình bằng file AutoCAD 2D'),
  p('a.4 Bản vẽ mặt cắt công trình bằng file AutoCAD 2D'),
  p('a.5 Bản vẽ mặt bằng nội thất từng mẫu bằng file AutoCAD 2D (đối với sản xuất mô hình nội thất)'),
  p('b) Hồ sơ vật liệu hoàn thiện:'),
  p('b.1 Bảng chỉ định vật liệu hoàn thiện và màu sắc công trình (nếu có)'),
  p('c) Ảnh phối cảnh:'),
  p('c.1 Ảnh phối cảnh công trình dự án (file jpg)'),
  p('c.2 Ảnh phối cảnh phòng nội thất'),
  p('c.3 Ảnh phối cảnh 3D căn hộ'),
  p('d) Thông tin tít và chú thích mô hình gồm:'),
  p('d.1 Tên dự án'),
  p('d.2 File thiết kế logo của dự án bằng file illustrator hoặc corel'),
  p('d.3 Thông tin và logo chủ đầu tư'),
  p('d.4 Nội dung chú thích'),
  p('Sau khi Bên B nhận được hồ sơ từ Bên A, Bên B sẽ tiến hành in hồ sơ để gửi Bên A xác nhận trước khi triển khai công việc. Thời gian chờ xác nhận Hồ sơ từ Bên A không tính vào thời gian sản xuất Mô hình theo quy định tại Điều 1.6.'),
  p('Hồ sơ xác nhận gồm:'),
  p('• Khung Tổng mặt bằng của mô hình'),
  p('• Bản vẽ thiết kế Khung chân của mô hình'),
  p('• Bản vẽ mặt bằng, mặt đứng của Công trình (Đối với các hạng mục mô hình công trình)'),
  p('• Bảng mã màu sắc của công trình'),
  p('• Thiết kế và vị trí đặt tít mô hình'),
  subTitle('1.8. Các phụ kiện kèm theo'),
  p('• Chân mô hình và kính biên bảo vệ mô hình'),
  p('• Tem thương hiệu Mô hình Việt của Bên B trên sản phẩm'),

  h3('ĐIỀU 2 - GIÁ TRỊ HỢP ĐỒNG VÀ PHƯƠNG THỨC THANH TOÁN'),
  subTitle('2.1. Tổng giá trị hợp đồng'),
  p(`là ${token('total_after_tax')} VND (Bằng chữ: ${token('total_after_tax_words')}). Tổng giá trị hợp đồng đã bao gồm thuế VAT ${token('vat_percent')}% và chi phí vận chuyển, lắp đặt mô hình 01 lần tại ${token('delivery_address')}`),
  subTitle('2.2. Chi phí thay đổi theo bản vẽ cập nhật'),
  p('Hồ sơ bản vẽ được Bên A bàn giao cho Bên B theo quy định tại Điều 1.7 là hồ sơ bản vẽ cuối cùng trước khi hai bên ký kết hợp đồng. Nếu Bên A yêu cầu Bên B cập nhật hồ sơ bản vẽ mới dẫn tới việc chỉnh sửa mô hình và kéo dài tiến độ sản xuất mô hình thì Bên B sẽ căn cứ theo tỉ lệ thay đổi để đề xuất cho Bên A chi phí và thời gian tăng thêm của phần điều chỉnh. Khoảng thời gian chờ quyết định của Bên A sẽ không tính vào thời gian sản xuất mô hình.'),
  subTitle('2.3. Tạm ứng'),
  p(`Ngay sau khi ký kết Hợp đồng, Bên A sẽ tạm ứng cho Bên B ${token('advance_percent')}% giá trị Hợp đồng tương đương với số tiền ${token('advance_amount')} VND (Bằng chữ: ${token('advance_amount_words')}).`),
  subTitle('2.4. Thanh toán Đợt 1'),
  p('Sau khi Bên B thực hiện được 80% khối lượng công việc bao gồm các hạng mục:'),
  p('- Hoàn thành 80% phần nền: sơn đường, vỉa hè, đường đi bộ; đã dán đường, vỉa hè; hệ thống mặt nước.'),
  p('- Hoàn thành 80% khối lượng công trình: Sơn, ghép lên khối bao gồm cốt, tường, đế, kính và đang dán các chi tiết công trình như đố kính, lan can, ban công.'),
  p('- Hoàn thành 80% phần trang trí cảnh quan: bao gồm chuẩn bị đầy đủ nguyên, phụ liệu trang trí cảnh quan, đã trồng cây tuyến đường và một phần trang trí cây hoa cảnh quan.'),
  p('- Hoàn thành 80% phần khung, chân mô hình: đã xong phần thiết kế, ghép thô, lên khung.'),
  p('- Hoàn thành 70% hệ thống ánh sáng: chuẩn bị đủ sản phẩm điện cho toàn bộ mô hình, đã hoàn thành điện phần nền bao gồm: giao thông, đèn tín hiệu giao thông (nếu có), đèn trang trí cảnh quan (30%) và 30% phần đèn công trình.'),
  p(`Bên B gửi đề nghị thanh toán đợt 1 cho bên A. Trong vòng 02 ngày kể từ ngày nhận được đề nghị thanh toán Bên A sẽ thanh toán cho Bên B ${token('payment2_percent')}% tiếp theo hợp đồng, tương đương số tiền ${token('payment2_amount')} VND (Bằng chữ: ${token('payment2_amount_words')}). Nếu quá thời gian 02 ngày kể từ khi bên A nhận được đề nghị thanh toán mà chưa thanh toán cho bên B, bên B sẽ hoãn việc sản xuất đến khi nhận được thanh toán lần 1, thời gian chờ nhận thanh toán lần 1 từ Bên A sẽ không tính vào thời gian sản xuất theo quy định tại điều 1.6 của hợp đồng này. Thời gian được cộng thêm vào thời gian sản xuất của bên B sẽ được tính bằng số ngày chậm thanh toán đợt 1 của bên A.`),
  subTitle('2.5. Thanh toán Đợt 2 - Cuối cùng'),
  p(`Bên B sẽ tiến hành vận chuyển, lắp đặt và bàn giao sản phẩm ngay sau khi hai bên nghiệm thu sản phẩm cuối cùng tại văn phòng của Bên B. Bên A sẽ thanh toán nốt cho Bên B giá trị còn lại của hợp đồng, tương đương số tiền ${token('payment3_amount')} VND (Bằng chữ: ${token('payment3_amount_words')}) trong vòng 05 ngày kể từ ngày Bên B bàn giao mô hình và đầy đủ hồ sơ thanh toán cho Bên A.`),
  p('Hồ sơ thanh toán bao gồm:'),
  p('a. Biên bản bàn giao mô hình được xác nhận bởi đại diện hai bên.'),
  p('b. Hoá đơn tài chính – bản gốc.'),
  p('c. Biên bản nghiệm thu và thanh lý hợp đồng có dấu và chữ ký của người ký Hợp đồng này.'),
  p('d. Đề nghị thanh toán.'),
  p('e. Phiếu bảo hành sản phẩm.'),
  p('f. Cam kết Bảo lãnh bảo hành của Ngân hàng trong vòng 12 tháng kể từ ngày bàn giao sản phẩm với mức bảo lãnh 3% giá trị Hợp đồng (áp dụng với hợp đồng có giá trị từ 1 tỷ đồng trở lên)'),
  subTitle('2.6. Phương thức thanh toán'),
  p('Bằng Chuyển khoản vào tài khoản ngân hàng của Bên B'),

  h3('ĐIỀU 3 - GIAO NHẬN SẢN PHẨM'),
  subTitle('3.1. Địa điểm bàn giao'),
  p(token('delivery_address')),
  subTitle('3.2. Thời gian giao nhận mô hình'),
  p('Trong vòng 01 ngày làm việc kể từ ngày hai Bên ký Biên bản nghiệm thu sản phẩm tại văn phòng của Bên B, Bên B sẽ vận chuyển và lắp đặt mô hình tại địa điểm đã xác định tại điều 3.1.'),
  subTitle('3.3. Hồ sơ tài liệu giao nhận'),
  p('Biên bản bàn giao mô hình được ký xác nhận bởi đại diện hai Bên.'),
  subTitle('3.4. Bảo hành'),
  p('a) Bảo hành miễn phí:'),
  p(`Bên B bảo hành miễn phí toàn bộ các sản phẩm trong hợp đồng này cho Bên A trong thời gian ${token('warranty_months')} tháng kể từ ngày bàn giao sản phẩm khi sản phẩm bị hỏng do lỗi kỹ thuật bao gồm: lỗi bong keo, vỡ kết cấu tự nhiên, sụt, lún khung Mô hình tự nhiên, đèn trên Mô hình không sáng, nháy hoặc bị cháy. Tùy theo từng trường hợp cụ thể, chúng tôi sẽ thay mới hoặc sửa chữa các chi tiết để đảm bảo sản phẩm vận hành ổn định, lâu bền. Trong thời gian 02 ngày kể từ ngày nhận được thông báo từ Bên A, Bên B cử đại diện đến kiểm tra, chỉnh sửa.`),
  p('b) Miễn trừ bảo hành:'),
  p('Bên B sẽ không thực hiện bảo hành những lỗi do người sử dụng gây ra và sản phẩm được sử dụng, bảo quản không theo đúng hướng dẫn sử dụng và bảo quản của Bên B. Sản phẩm bị hỏng do bị ảnh hưởng bởi các yếu tố thời tiết, bụi bẩn, quá trình vận chuyển, hoả hoạn, ngập lụt hoặc các nguyên nhân bất khả kháng khác. Bên A tự ý thay đổi, sửa chữa, vận chuyển Mô hình mà không được sự đồng ý bằng văn bản của Bên B hoặc đã được đưa ra hướng dẫn mà không làm theo hướng dẫn hoặc làm sai so với hướng dẫn.'),

  h3('ĐIỀU 4 - QUYỀN LỢI VÀ TRÁCH NHIỆM CỦA CÁC BÊN'),
  subTitle('4.1. Quyền lợi và trách nhiệm của Bên A'),
  p('a, Cung cấp cho Bên B đầy đủ hồ sơ tài liệu liên quan đến việc sản xuất và lắp đặt mô hình trước khi làm thủ tục ký kết hợp đồng.'),
  p('b, Tạo mọi điều kiện thuận lợi để Bên B hoàn thành tốt công việc đã thoả thuận trên đây.'),
  p('c, Tạm ứng và thanh toán cho Bên B đầy đủ, đúng thời hạn theo quy định tại Điều 2 của Hợp đồng. Trong trường hợp Bên A không thanh toán đúng tiến độ (chậm thanh toán) theo quy định tại Điều 2 của hợp đồng này, Bên A phải nộp phạt cho Bên B với mức 1% giá trị hợp đồng vi phạm cho một ngày chậm trễ. Đồng thời, Bên B có quyền từ chối mọi dịch vụ liên quan đến bảo hành sản phẩm và các dịch vụ hỗ trợ khác cho tới khi nhận được thanh toán từ Bên A.'),
  p('d, Chịu trách nhiệm pháp lý về các yêu cầu thiết kế, tài liệu gửi cho Bên B, có trách nhiệm tới kiểm tra và nghiệm thu từng phần mô hình.'),
  p('e, Thực hiện các nghĩa vụ khác theo Hợp đồng này và theo các quy định hiện hành của pháp luật.'),
  subTitle('4.2. Quyền lợi và trách nhiệm của Bên B'),
  p('a, Hoàn thành các công việc theo yêu cầu của Bên A, đảm bảo chất lượng kỹ thuật, mỹ thuật của sản phẩm và đảm bảo đúng tiến độ thực hiện công việc theo quy định tại hợp đồng này.'),
  p('b, Lắp đặt và kiểm tra kỹ thuật lắp đặt mô hình tại địa điểm bàn giao, đảm bảo mô hình sau khi được lắp đặt đúng với các tiêu chuẩn quy định tại hợp đồng này và biên bản nghiệm thu.'),
  p('c, Kịp thời xử lý các sai sót và bổ sung để hoàn chỉnh sản phẩm khi tự phát hiện sai sót và khi có yêu cầu của Bên A.'),
  p('d, Bàn giao sản phẩm đúng thời hạn và địa điểm đã thoả thuận ở Điều 3 của hợp đồng này. Trong trường hợp Bên B không bàn giao mô hình đúng tiến độ (chậm tiến độ) theo quy định tại điều 3 của hợp đồng này, Bên B phải nộp phạt cho Bên A với mức 1% giá trị hợp đồng vi phạm cho một ngày chậm trễ.'),
  p('e, Thực hiện các nghĩa vụ khác theo Hợp đồng này và theo các quy định hiện hành của pháp luật.'),
  p('f, Bên B được quyền dán tem thương hiệu của Mô hình Việt trên tất cả các sản phẩm.'),

  h3('ĐIỀU 5 - ĐIỀU KHOẢN LƯU KHO'),
  p('Bên A sẽ thanh toán cho Bên B chi phí lưu kho mô hình với mức phí 500.000VNĐ/tháng/m2 (chưa bao gồm thuế VAT) diện tích mô hình (diện tích mô hình được tính theo kích thước mô hình được nêu tại Điều 1 của hợp đồng này) trong các trường hợp sau:'),
  subTitle('5.1. Trường hợp 1'),
  p('Từ ngày thứ 06 kể từ khi hai bên tiến hành nghiệm thu hoàn thành 80% khối lượng công việc mà Bên A chưa thanh toán lần 1 cho Bên B theo Khoản 2.4 Điều 2 của hợp đồng này cho đến ngày Bên B nhận được thanh toán lần 1.'),
  subTitle('5.2. Trường hợp 2'),
  p('Mô hình chưa bàn giao nhưng Bên A có yêu cầu điều chỉnh, cập nhật mới khi mô hình đã lên khối lượng.'),
  p('Từ ngày làm việc thứ 06 kể từ ngày Bên B gửi đề xuất chi phí và thời gian phát sinh chỉnh sửa mô hình cho Bên A mà Bên A chưa có phản hồi, Bên B sẽ tạm dừng sản xuất và tính phí lưu kho cho đến khi nhận được phản hồi từ Bên A.'),
  p('Trong trường hợp sản phẩm của Bên B không đảm bảo thực hiện theo hồ sơ cung cấp và mẫu màu sắc được phê duyệt bởi Bên A, việc Bên A chưa nhận bàn giao không bị coi là từ chối nhận hàng và Bên A không phải chịu chi phí lưu kho cho đến khi Bên B đảm bảo thực hiện đúng theo hồ sơ cung cấp và mẫu màu sắc được phê duyệt.'),

  h3('ĐIỀU 6 - BẤT KHẢ KHÁNG'),
  subTitle('6.1. Sự kiện bất khả kháng'),
  p('Trong thời gian thực hiện hợp đồng này, những sự kiện sau được coi là sự kiện bất khả kháng : Bão lụt, động đất, chiến tranh, hoả hoạn, sự thay đổi của chính sách, pháp luật của nhà nước hoặc các sự kiện khách quan khác.'),
  p('Với điều kiện :'),
  p('a, Sự kiện đó hoàn toàn nằm ngoài sự kiểm soát hợp lý hoặc không do lỗi hoặc sơ suất của bên bị ảnh hưởng bởi sự kiện bất khả kháng, mặc dù bên đó đã áp dụng mọi biện pháp cần thiết và trong khả năng cho phép để đề phòng, khắc phục hoặc giảm bớt thiệt hại, gây ra việc chậm trễ hoặc gián đoạn, đình trệ việc thực hiện nghĩa vụ trong Hợp đồng này.'),
  p('b, Trong thời hạn 3 ngày kể từ ngày xảy ra sự kiện bất khả kháng, Bên bị ảnh hưởng bởi sự kiện bất khả kháng phải thông báo văn bản cho bên kia, trong đó nêu chi tiết về sự kiện bất khả kháng, các biện pháp đã tiến hành để đề phòng, khắc phục thiệt hại, dự kiến kế hoạch khắc phục và biện pháp giải quyết.'),
  p('c, Trừ khi có ý kiến khác của bên A bằng văn bản, Bên B vẫn phải tiếp tục thực hiện các nghĩa vụ của mình theo Hợp đồng này theo hoàn cảnh thực tế cho phép và phải tiến hành mọi biện pháp hợp lý để thực hiện các phần việc không bị sự kiện bất khả kháng gây trở ngại.'),

  h3('ĐIỀU 7 - ĐIỀU KHOẢN CHUNG'),
  subTitle('7.1. Cam kết thực hiện'),
  p('Hai Bên cam kết thực hiện nghiêm chỉnh các điều khoản của Hợp đồng này. Bất kỳ sự thay đổi hay bổ sung nào phải được chấp thuận bằng văn bản của cả hai Bên.'),
  subTitle('7.2. Hiệu lực hợp đồng'),
  p('Hợp đồng này hiệu lực kể từ ngày ký, từ lúc Bên B nhận được đầy đủ tài liệu để thực hiện sản xuất như quy định ở Điều 1 và nhận được việc tạm ứng theo quy định ở Điều 2.3. Khi Bên A nhận được mô hình và Bên B nhận được đầy đủ thanh toán theo quy định ở Điều 2 và Điều 3 thì Hợp đồng này được coi như thanh lý.'),
  subTitle('7.3. Áp dụng pháp luật'),
  p('Hợp đồng này được điều chỉnh theo pháp luật Việt Nam.'),
  subTitle('7.4. Giải quyết tranh chấp'),
  p('Trong trường hợp có vướng mắc trong quá trình thực hiện Hợp đồng, các Bên nỗ lực tối đa, chủ động bàn bạc để tháo gỡ và thương lượng giải quyết. Mọi tranh chấp không giải quyết được bằng thương lượng sẽ được đưa ra Tòa án có thẩm quyền tại thành phố Hà Nội để giải quyết. Phán quyết của Tòa án là quyết định cuối cùng buộc hai bên phải chấp hành.'),
  subTitle('7.5. Số bản hợp đồng'),
  p('Hợp đồng này được lập thành 04 bản mỗi bên giữ 02 bản có giá trị pháp lý ngang nhau.'),
].join('');

export default function DieuKhoanThanhToanTab({
  dieuKhoan,
  setDieuKhoan,
  thoiGianSanXuat: propThoiGianSanXuat,
  setThoiGianSanXuat: propSetThoiGianSanXuat,
  baoHanhThang: propBaoHanhThang,
  setBaoHanhThang: propSetBaoHanhThang,
  nghiemThuLan1: propNghiemThuLan1,
  setNghiemThuLan1: propSetNghiemThuLan1,
  nghiemThuCuoi: propNghiemThuCuoi,
  setNghiemThuCuoi: propSetNghiemThuCuoi,
}: DieuKhoanThanhToanTabProps) {
  const [blockType, setBlockType] = useState('p');
  const [localThoiGianSanXuat, setLocalThoiGianSanXuat] = useState<number>(60);
  const [localBaoHanhThang, setLocalBaoHanhThang] = useState<number>(18);
  const [localNghiemThuLan1, setLocalNghiemThuLan1] = useState<string>('');
  const [localNghiemThuCuoi, setLocalNghiemThuCuoi] = useState<string>('');
  const editorRef = useRef<HTMLDivElement>(null);

  const thoiGianSanXuat = propThoiGianSanXuat !== undefined ? propThoiGianSanXuat : localThoiGianSanXuat;
  const setThoiGianSanXuat = (v: number) => {
    setLocalThoiGianSanXuat(v);
    propSetThoiGianSanXuat?.(v);
  };
  const baoHanhThang = propBaoHanhThang !== undefined ? propBaoHanhThang : localBaoHanhThang;
  const setBaoHanhThang = (v: number) => {
    setLocalBaoHanhThang(v);
    propSetBaoHanhThang?.(v);
  };
  const nghiemThuLan1 = propNghiemThuLan1 !== undefined ? propNghiemThuLan1 : localNghiemThuLan1;
  const setNghiemThuLan1 = (v: string) => {
    setLocalNghiemThuLan1(v);
    propSetNghiemThuLan1?.(v);
  };
  const nghiemThuCuoi = propNghiemThuCuoi !== undefined ? propNghiemThuCuoi : localNghiemThuCuoi;
  const setNghiemThuCuoi = (v: string) => {
    setLocalNghiemThuCuoi(v);
    propSetNghiemThuCuoi?.(v);
  };

  useEffect(() => {
    if (!editorRef.current) return;
    const nextHtml = dieuKhoan || '';
    if (editorRef.current.innerHTML !== nextHtml) {
      editorRef.current.innerHTML = nextHtml;
    }
  }, [dieuKhoan]);

  const syncContent = () => {
    if (editorRef.current && setDieuKhoan) {
      setDieuKhoan(editorRef.current.innerHTML);
    }
  };

  const execFormat = (command: string, value?: string) => {
    editorRef.current?.focus();
    document.execCommand(command, false, value);
    syncContent();
  };

  const handleBlockChange = (tag: string) => {
    setBlockType(tag);
    execFormat('formatBlock', tag);
  };

  const handleInsertLink = () => {
    const url = window.prompt('Nhập đường dẫn liên kết (URL):', 'https://');
    if (url) execFormat('createLink', url);
  };

  const handleLoadDefault = () => {
    if (!editorRef.current) return;
    editorRef.current.innerHTML = DEFAULT_TERMS_HTML;
    syncContent();
  };

  const toolbarButtons = [
    { icon: <IconBold size={14} />, title: 'In đậm', cmd: 'bold' },
    { icon: <IconItalic size={14} />, title: 'In nghiêng', cmd: 'italic' },
    { icon: <IconUnderline size={14} />, title: 'Gạch chân', cmd: 'underline' },
    { icon: <IconStrikethrough size={14} />, title: 'Gạch ngang', cmd: 'strikeThrough' },
  ];

  const listAlignButtons = [
    { icon: <IconListNumbers size={14} />, title: 'Danh sách số', cmd: 'insertOrderedList' },
    { icon: <IconList size={14} />, title: 'Danh sách chấm', cmd: 'insertUnorderedList' },
    { icon: <IconAlignLeft size={14} />, title: 'Căn trái', cmd: 'justifyLeft' },
    { icon: <IconAlignCenter size={14} />, title: 'Căn giữa', cmd: 'justifyCenter' },
    { icon: <IconAlignRight size={14} />, title: 'Căn phải', cmd: 'justifyRight' },
  ];

  return (
    <>
      <div className="space-y-4 animate-fade-in text-xs text-slate-700">
        {/* SECTION 1: HEADER & ACTION BUTTONS */}
        <div className="flex items-center justify-between pt-1">
          <div className="text-xs font-bold text-slate-600 uppercase tracking-wide">
            NỘI DUNG ĐIỀU KHOẢN HỢP ĐỒNG
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleLoadDefault}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200/90 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg transition-colors cursor-pointer shadow-2xs"
            >
              <IconBolt size={14} className="text-amber-500" />
              <span>Nạp mặc định</span>
            </button>
          </div>
        </div>

        {/* SECTION 2: RICH TEXT EDITOR */}
        <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-2xs">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center gap-1 px-3 py-2 border-b border-slate-200 bg-slate-50/80 select-none">
            <select
              value={blockType}
              onChange={(e) => handleBlockChange(e.target.value)}
              className="h-7 px-2 text-xs font-medium text-slate-700 bg-transparent border border-transparent hover:border-slate-200 rounded focus:outline-none cursor-pointer"
            >
              <option value="p">Normal</option>
              <option value="h1">Heading 1</option>
              <option value="h2">Heading 2</option>
              <option value="h3">Heading 3</option>
            </select>

            <div className="h-4 w-px bg-slate-200 mx-1" />

            {toolbarButtons.map((btn) => (
              <button
                key={btn.cmd}
                type="button"
                title={btn.title}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => execFormat(btn.cmd)}
                className="w-7 h-7 flex items-center justify-center rounded text-slate-600 hover:bg-slate-200/70 hover:text-slate-900 cursor-pointer transition-colors"
              >
                {btn.icon}
              </button>
            ))}

            <div className="h-4 w-px bg-slate-200 mx-1" />

            {listAlignButtons.map((btn) => (
              <button
                key={btn.cmd}
                type="button"
                title={btn.title}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => execFormat(btn.cmd)}
                className="w-7 h-7 flex items-center justify-center rounded text-slate-600 hover:bg-slate-200/70 hover:text-slate-900 cursor-pointer transition-colors"
              >
                {btn.icon}
              </button>
            ))}

            <div className="h-4 w-px bg-slate-200 mx-1" />

            <button
              type="button"
              title="Đánh dấu nổi bật"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => execFormat('hiliteColor', '#fef08a')}
              className="w-7 h-7 flex items-center justify-center rounded text-slate-600 hover:bg-slate-200/70 hover:text-slate-900 cursor-pointer transition-colors"
            >
              <IconHighlight size={14} />
            </button>

            <button
              type="button"
              title="Chèn liên kết"
              onMouseDown={(e) => e.preventDefault()}
              onClick={handleInsertLink}
              className="w-7 h-7 flex items-center justify-center rounded text-slate-600 hover:bg-slate-200/70 hover:text-slate-900 cursor-pointer transition-colors"
            >
              <IconLink size={14} />
            </button>

            <button
              type="button"
              title="Xóa định dạng"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => execFormat('removeFormat')}
              className="w-7 h-7 flex items-center justify-center rounded text-slate-600 hover:bg-slate-200/70 hover:text-slate-900 cursor-pointer transition-colors"
            >
              <IconClearFormatting size={14} />
            </button>
          </div>

          {/* Editable Document Area */}
          <div
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            onInput={syncContent}
            data-placeholder="Nhập nội dung điều khoản hợp đồng..."
            className="min-h-[340px] max-h-[45vh] overflow-y-auto px-5 py-4 text-[12.5px] leading-relaxed text-slate-700 outline-none bg-white empty:before:content-[attr(data-placeholder)] empty:before:text-slate-400 empty:before:pointer-events-none"
          />
        </div>

        {/* SECTION 3: THAM SỐ THAM KHẢO */}
        <div className="space-y-3 pt-1">
          <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wide">
            THAM SỐ THAM KHẢO
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                Thời gian sản xuất (ngày)
              </label>
              <input
                type="number"
                value={thoiGianSanXuat}
                onChange={(e) => setThoiGianSanXuat(parseInt(e.target.value, 10) || 0)}
                className="w-full text-xs bg-[#f8fafc]/90 border border-slate-200/90 rounded-xl px-3.5 py-2.5 text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#406c89] transition-all font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                Bảo hành (tháng)
              </label>
              <input
                type="number"
                value={baoHanhThang}
                onChange={(e) => setBaoHanhThang(parseInt(e.target.value, 10) || 0)}
                className="w-full text-xs bg-[#f8fafc]/90 border border-slate-200/90 rounded-xl px-3.5 py-2.5 text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#406c89] transition-all font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                Dự kiến nghiệm thu lần 1 (ngày thứ)
              </label>
              <input
                type="number"
                min={0}
                value={nghiemThuLan1}
                onChange={(e) => setNghiemThuLan1(e.target.value)}
                placeholder={`${Math.round(thoiGianSanXuat * 0.9)} (tự tính)`}
                className="w-full text-xs bg-[#f8fafc]/90 border border-slate-200/90 rounded-xl px-3.5 py-2.5 text-slate-800 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-[#406c89] transition-all font-mono"
              />
              <p className="text-[10.5px] text-slate-400">
                Để trống để tự tính (90% thời gian SX)
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">
                Dự kiến nghiệm thu cuối (ngày thứ)
              </label>
              <input
                type="number"
                min={0}
                value={nghiemThuCuoi}
                onChange={(e) => setNghiemThuCuoi(e.target.value)}
                placeholder={`${thoiGianSanXuat} (tự tính)`}
                className="w-full text-xs bg-[#f8fafc]/90 border border-slate-200/90 rounded-xl px-3.5 py-2.5 text-slate-800 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-[#406c89] transition-all font-mono"
              />
              <p className="text-[10.5px] text-slate-400">
                Để trống để tự tính (100% thời gian SX)
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
