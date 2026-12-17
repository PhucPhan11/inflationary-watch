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

  aboutTitle: 'Về số liệu này',
  aboutMonthly: 'Theo tháng: giá tiêu dùng tăng bao nhiêu so với cùng tháng của năm trước.',
  aboutYearly:
    'Theo năm: mức giá bình quân cả năm tăng bao nhiêu so với năm trước. Chỉ hiển thị những năm đã kết thúc. Số liệu các năm gần nhất có thể là ước tính của IMF và được điều chỉnh sau.',
  source: 'Nguồn: Quỹ Tiền tệ Quốc tế (IMF).',
  sourceMonthly: 'Chỉ số giá tiêu dùng (theo tháng)',
  sourceYearly: 'Triển vọng Kinh tế Thế giới (theo năm)',
  noData: 'Không có dữ liệu. Hãy chạy "npm run refresh" trong thư mục dự án rồi tải lại trang.',
};
