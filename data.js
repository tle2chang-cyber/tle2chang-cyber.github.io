// ======================================================================
//  NỘI DUNG PORTFOLIO — chỉnh sửa tại đây là đủ, không cần đụng code khác
// ======================================================================

window.SITE = {
  name: "Thắng Lê",
  role: "Video Production",
  tagline: "Kể chuyện bằng khung hình.",
  intro: "TVC, phim ngắn, hoạt hình, AI video và motion graphic — từ ý tưởng đến bản dựng cuối cùng.",
  email: "tle2chang@gmail.com",
  phone: "0865 860 126",
  socials: [                           // ← thêm mạng xã hội, ví dụ: { label: "Facebook", url: "https://..." }
  ],
  about: {
    photo: "media/portrait.jpg",
    years: 5,
    text: "5 năm trong nghề video production, mình làm trọn vẹn một dự án: từ ý tưởng, kịch bản, tiền kỳ, quay, đến hậu kỳ dựng, màu, âm thanh — và cả video AI.",
    skills: ["Ý tưởng & kịch bản", "Tiền kỳ & sản xuất", "Quay phim", "Dựng & hậu kỳ", "Motion graphic", "Video AI"],
  },
};

// Danh mục — thứ tự ở đây là thứ tự hiển thị trên trang
window.CATEGORIES = [
  { id: "csgt",  name: "Series CSGT",  headline: "Series CSGT.",  sub: "An toàn giao thông, cùng Cảnh sát Giao thông." },
  { id: "tvc",   name: "TVC",          headline: "TVC.",          sub: "Thương hiệu, kể bằng cảm xúc." },
  { id: "film",  name: "Phim ngắn",    headline: "Phim ngắn.",    sub: "Những câu chuyện trọn vẹn trong vài phút." },
  { id: "anim",  name: "Hoạt hình",    headline: "Animated series.", sub: "Thế giới riêng, nhân vật riêng." },
  { id: "ai",    name: "AI",           headline: "AI Video.",     sub: "Hình ảnh chưa từng được quay." },
  { id: "mg",    name: "Motion Graphic", headline: "Motion Graphic.", sub: "Chuyển động có chủ đích." },
  { id: "th",    name: "Talking Head", headline: "Talking Head.", sub: "Gần gũi, rõ ràng, giữ chân người xem." },
];

// Tác phẩm video. "v": true = video dọc 9:16. "feature": true = dùng làm ảnh nền cho ô danh mục
window.WORKS = [
  { id: "csgt-t02", cat: "csgt", title: "Vượt xe, chuyển làn trên cao tốc" },
  { id: "csgt-t12", cat: "csgt", title: "Đèn pha gây chói: dùng sao cho đúng?" },
  { id: "csgt-t14", cat: "csgt", title: "Xảy ra tai nạn: bạn sẽ làm gì?" },
  { id: "csgt-t16", cat: "csgt", title: "Giao xe cho người không đủ điều kiện" },
  { id: "csgt-t17", cat: "csgt", title: "Có giấy phép, lái được mọi loại xe?" },
  { id: "csgt-t18", cat: "csgt", title: "Thời gian lái xe kinh doanh vận tải" },
  { id: "csgt-t19", cat: "csgt", title: "Người nước ngoài lái xe tại Việt Nam" },
  { id: "csgt-t20", cat: "csgt", title: "Văn hoá giao thông an toàn" },
  { id: "csgt-t21", cat: "csgt", title: "An toàn giao thông đường thuỷ" },
  { id: "csgt-t22", cat: "csgt", title: "Camera AI ghi nhận vi phạm" },
  { id: "csgt-t23", cat: "csgt", title: "Dừng, đỗ xe đúng quy định" },
  { id: "csgt-t24", cat: "csgt", title: "Chấp hành báo hiệu đường bộ", feature: true },
  { id: "csgt-t26", cat: "csgt", title: "Điểm mù xe tải, container, xe khách" },
  { id: "csgt-t27", cat: "csgt", title: "Mua xe mới: đăng ký trực tuyến" },
  { id: "csgt-t28", cat: "csgt", title: "An toàn đường ngang đường sắt" },

  { id: "tvc-vsr",              cat: "tvc",  title: "VSR",                    feature: true },
  { id: "tvc-prepcando-series", cat: "tvc",  title: "PREPCANDO #1–3" },
  { id: "tvc-lo-trinh",         cat: "tvc",  title: "Lộ trình" },
  { id: "tvc-hanh-trinh",       cat: "tvc",  title: "Hành trình" },

  { id: "film-kb1",             cat: "film", title: "Tết là nhất #1",            feature: true },
  { id: "film-kb2",             cat: "film", title: "Tết là nhất #2" },

  { id: "anim-pte-1",           cat: "anim", title: "PTE — Trailer 1",        feature: true },
  { id: "anim-pte-2",           cat: "anim", title: "PTE — Trailer 2" },

  { id: "ai-vlcm-1",             cat: "ai",   title: "Võ Lâm Cửu Mệnh — Tập 1" },
  { id: "ai-vlcm-2",             cat: "ai",   title: "Võ Lâm Cửu Mệnh — Tập 2" },
  { id: "ai-vlcm-3",             cat: "ai",   title: "Võ Lâm Cửu Mệnh — Tập 3" },
  { id: "ai-vlcm-4",             cat: "ai",   title: "Võ Lâm Cửu Mệnh — Tập 4" },
  { id: "ai-vlcm-5",             cat: "ai",   title: "Võ Lâm Cửu Mệnh — Tập 5" },
  { id: "ai-vlcm-6",             cat: "ai",   title: "Võ Lâm Cửu Mệnh — Tập 6" },
  { id: "ai-vlcm-7",             cat: "ai",   title: "Võ Lâm Cửu Mệnh — Tập 7" },
  { id: "ai-lms",                cat: "ai",   title: "Võ Lâm Cửu Mệnh — Lý Mạc Sầu" },
  { id: "ai-skoda",             cat: "ai",   title: "Skoda Kodiaq",           feature: true },
  { id: "ai-thu",               cat: "ai",   title: "Võ Lâm Chi Mệnh — Thần Thú" },
  { id: "ai-ads-1",              cat: "ai",   title: "Võ Lâm Cửu Mệnh Ads — 4 Kén Trứng", v: true },
  { id: "ai-ads-2",              cat: "ai",   title: "Võ Lâm Cửu Mệnh Ads — Xịt Nước Vũ Khí", v: true },
  { id: "ai-ads-3",              cat: "ai",   title: "Võ Lâm Cửu Mệnh Ads — Máy Gia Tốc Ngọc", v: true },
  { id: "ai-hmmh",              cat: "ai",   title: "Hmmh — Fashion" },
  { id: "ai-xanhsm",            cat: "ai",   title: "Xanh SM" },
  { id: "ai-coloa",             cat: "ai",   title: "Cổ Loa" },
  { id: "ai-wuxia-1",           cat: "ai",   title: "Wuxia — I" },
  { id: "ai-wuxia-2",           cat: "ai",   title: "Wuxia — II" },
  { id: "ai-wuxia-3",           cat: "ai",   title: "Wuxia — III" },
  { id: "ai-dog-robot",         cat: "ai",   title: "Dog & Robot" },
  { id: "ai-balloon-1",         cat: "ai",   title: "Balloon — I",  v: true },
  { id: "ai-balloon-2",         cat: "ai",   title: "Balloon — II", v: true },

  { id: "mg-lig-1",             cat: "mg",   title: "LIG Ads 01", v: true, feature: true },
  { id: "mg-lig-2",             cat: "mg",   title: "LIG Ads 02", v: true },

  { id: "th-zen-4",             cat: "th",   title: "Zen — Ep. 4", v: true, feature: true },
  { id: "th-zen-8",             cat: "th",   title: "Zen — Ep. 8", v: true },
];

// Bộ ảnh
window.PHOTOS = [
  { id: "homestay", name: "Homestay",        count: 21 },
  { id: "office",   name: "Văn phòng Sài Gòn", count: 16 },
];
