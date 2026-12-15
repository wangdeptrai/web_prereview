export interface MediaGalleryItem {
  id: string;
  title: string;
  category: 'Không gian học' | 'Thiết bị QR' | 'Giao diện HUBS';
  caption: string;
  imageUrl: string;
  alt: string;
  aspectClass: string;
  isConceptPlaceholder: boolean;
}

const BASE = import.meta.env.BASE_URL;

export const MEDIA_CONFIG = {
  heroImageUrl: `${BASE}src/assets/images/c3_study.jpg`,
  heroImageAlt: 'Ảnh thực tế sinh viên tự học tại Homies C3, ULIS',
  // Video demo quay trực tiếp quy trình sử dụng HUBS (lưu tại public/videos/hubs-demo.webm)
  localDemoVideoUrl: `${BASE}videos/hubs-demo.webm`,
  // Thay URL video YouTube thực tế của nhóm tại đây khi phát hành video giới thiệu dự án
  youtubeEmbedUrl: '',
  youtubeWatchUrl: 'https://www.youtube.com',
  videoTitle: 'Video giới thiệu quy trình Chạm QR – Giữ chỗ thật tại Homies ULIS',
  videoDescription:
    'Video minh họa hành trình 4 bước từ lúc sinh viên kiểm tra bàn trống trên web, quét QR trên bảng mica đến khi check-in tại chỗ.',
  videoCoverUrl: `${BASE}src/assets/images/hubs_tablet_mockup_1796316343209.jpg`,
  galleryNote:
    'Hình ảnh thực tế tại Homies C3, Homies B2 và khuôn viên ULIS cùng mô hình tem QR & giao diện sản phẩm HUBS.',
};

export const GALLERY_ITEMS: MediaGalleryItem[] = [
  {
    id: 'gallery-c3-study',
    title: 'Không gian tự học Homies C3',
    category: 'Không gian học',
    caption: 'Sinh viên tự học tại Homies C3 với dãy bàn đơn và giá sách.',
    imageUrl: `${BASE}src/assets/images/c3_study.jpg`,
    alt: 'Ảnh thực tế: Không gian tự học Homies C3',
    aspectClass: 'aspect-[4/3]',
    isConceptPlaceholder: false,
  },
  {
    id: 'gallery-c3-sign',
    title: 'Lối vào Homies C3',
    category: 'Không gian học',
    caption: 'Biển Homies C3 — ULIS Co-working Space.',
    imageUrl: `${BASE}src/assets/images/c3_sign.jpg`,
    alt: 'Ảnh thực tế: Lối vào Homies C3',
    aspectClass: 'aspect-[4/3]',
    isConceptPlaceholder: false,
  },
  {
    id: 'gallery-c3-building',
    title: 'Cửa vào Nhà C3',
    category: 'Không gian học',
    caption: 'Nhà C3: tầng 1 là Homies C3, tầng 2 là Bộ phận Học liệu.',
    imageUrl: `${BASE}src/assets/images/c3_building.jpg`,
    alt: 'Ảnh thực tế: Cửa vào Nhà C3',
    aspectClass: 'aspect-[4/3]',
    isConceptPlaceholder: false,
  },
  {
    id: 'gallery-b2',
    title: 'Lối vào Homies B2',
    category: 'Không gian học',
    caption: 'Biển Homies B2 — ULIS Co-working Space tại phòng 101.',
    imageUrl: `${BASE}src/assets/images/b2_entrance.jpg`,
    alt: 'Ảnh thực tế: Lối vào Homies B2',
    aspectClass: 'aspect-[4/3]',
    isConceptPlaceholder: false,
  },
  {
    id: 'gallery-campus',
    title: 'Khuôn viên ULIS',
    category: 'Không gian học',
    caption: 'Một góc khuôn viên Trường Đại học Ngoại ngữ – ĐHQGHN.',
    imageUrl: `${BASE}src/assets/images/campus.jpg`,
    alt: 'Ảnh thực tế: Khuôn viên ULIS',
    aspectClass: 'aspect-[4/3]',
    isConceptPlaceholder: false,
  },
  {
    id: 'gallery-qr',
    title: 'Bảng mica QR định danh tại bàn',
    category: 'Thiết bị QR',
    caption: 'Mẫu bảng mica đặt cố định trên mỗi bàn để sinh viên quét check-in trong vòng 15 phút.',
    imageUrl: `${BASE}src/assets/images/qr_desk_stand_1796316263239.jpg`,
    alt: 'Minh họa bảng mica QR trên mặt bàn gỗ',
    aspectClass: 'aspect-[4/3]',
    isConceptPlaceholder: true,
  },
  {
    id: 'gallery-ui',
    title: 'Giao diện HUBS trên tablet & điện thoại',
    category: 'Giao diện HUBS',
    caption: 'Minh họa trải nghiệm chọn sơ đồ chỗ ngồi đồng bộ trên máy tính bảng và thiết bị di động.',
    imageUrl: `${BASE}src/assets/images/hubs_tablet_mockup_1796316343209.jpg`,
    alt: 'Minh họa giao diện HUBS trên tablet và smartphone',
    aspectClass: 'aspect-[16/9]',
    isConceptPlaceholder: true,
  },
];
