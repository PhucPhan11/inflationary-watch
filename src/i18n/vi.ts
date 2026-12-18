import type { Messages } from './en';

export const vi: Messages = {
  title: 'Lạm phát Việt Nam',
  freshness: (through, updated) => `Dữ liệu đến ${through} · Cập nhật ngày ${updated}`,
  latest: (period) => `Lạm phát mới nhất, ${period}, so với cùng kỳ năm trước`,
  latestUp: (points, period) => `Tăng ${points} điểm phần trăm so với ${period}`,
  latestDown: (points, period) => `Giảm ${points} điểm phần trăm so với ${period}`,
  latestUnchanged: (period) => `Không đổi so với ${period}`,

  viewLabel: 'Dữ liệu',
  views: { monthly: 'Theo tháng', yearly: 'Theo năm' },
  rangeLabel: 'Khoảng thời gian',
  ranges: {
    '1y': '1 năm',
    '5y': '5 năm',
    '10y': '10 năm',
    since2000: 'Từ 2000',
    since1990: 'Từ 1990',
    all: 'Tất cả',
  },

  chartTitle: { monthly: 'Lạm phát theo tháng', yearly: 'Lạm phát theo năm' },
  chartSubtitle: {
    monthly: 'Mức thay đổi giá tiêu dùng so với cùng tháng năm trước, %',
    yearly: 'Mức thay đổi giá tiêu dùng bình quân so với năm trước, %',
  },

  tableTitle: 'Số liệu, mới nhất trước',
  periodColumn: { monthly: 'Tháng', yearly: 'Năm' },
  rateColumn: 'Tỷ lệ lạm phát',
  changeColumn: {
    monthly: 'Thay đổi so với tháng trước (điểm %)',
    yearly: 'Thay đổi so với năm trước (điểm %)',
  },

  calcTitle: 'Giá trị đồng tiền theo thời gian',
  calcSubtitle: 'Số tiền cần có ở các năm khác để mua cùng lượng hàng hóa và dịch vụ, tính theo lạm phát bình quân năm.',
  amountLabel: 'Số tiền (VND)',
  yearLabel: 'Vào năm',
  calcEmpty: 'Nhập số tiền để xem giá trị của nó ở các năm khác.',
  calcHeadline: (amount, year) => `${amount} năm ${year} mua được tương đương`,
  calcIn: (value, period) => `${value} ${period.includes('/') ? 'vào ' : 'năm '}${period}`,
  estimateTag: 'ước tính',
  estimateNote: (period, year, rate, months, from) =>
    `Số liệu ${period} là ước tính: giá năm ${year} được tính tiếp với mức ${rate} mỗi năm, là tỷ lệ bình quân của ${months} tháng kể từ ${from}.`,
  calcChartTitle: 'Số tiền tương đương theo năm',
  calcChartNote: 'Thang logarit: mỗi nấc cao hơn gấp mười lần nấc bên dưới.',
  calcChartLabel: (amount, year) => `Biểu đồ giá trị tương đương của ${amount} năm ${year} qua các năm. Bảng bên dưới có đầy đủ số liệu.`,
  calcYearColumn: 'Năm',
  calcValueColumn: 'Số tiền tương đương',
  calcChangeColumn: (year) => `Thay đổi so với ${year}`,

  aboutTitle: 'Về số liệu này',
  aboutMonthly: 'Theo tháng: giá tiêu dùng tăng bao nhiêu so với cùng tháng của năm trước.',
  aboutYearly:
    'Theo năm: mức giá bình quân cả năm tăng bao nhiêu so với năm trước. Chỉ hiển thị những năm đã kết thúc. Số liệu các năm gần nhất có thể là ước tính của IMF và được điều chỉnh sau.',
  source: 'Nguồn: Quỹ Tiền tệ Quốc tế (IMF).',
  sourceMonthly: 'Chỉ số giá tiêu dùng (theo tháng)',
  sourceYearly: 'Triển vọng Kinh tế Thế giới (theo năm)',
  noData: 'Không có dữ liệu. Hãy chạy "npm run refresh" trong thư mục dự án rồi tải lại trang.',
};
