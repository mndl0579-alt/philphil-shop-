// 상품 데이터
// img 필드에 파일명을 넣으면 자동으로 이미지가 표시됩니다 (예: 'product1.jpg')
// img가 없으면 심볼(symbol)이 대신 표시됩니다
const PRODUCTS = [
  // ===== 가방 (BAG) =====
  { id: 1, brand: 'PHILPHIL', name: '필필 시그니처 숄더백 미니', sub: 'PVC 캔버스 / 골드 하드웨어', price: '215,000', original: '290,000', badge: 'NEW', cat: 'bag', symbol: 'PP', img: '' },
  { id: 2, brand: 'PHILPHIL', name: '필필 크로스바디 메신저백', sub: 'PVC 캔버스 / 블랙', price: '195,000', original: '260,000', badge: 'NEW', cat: 'bag', symbol: 'PP', img: '' },
  { id: 3, brand: 'PHILPHIL', name: '필필 클래식 플랩 미디엄', sub: '램스킨 / 골드 체인', price: '285,000', original: '380,000', badge: 'NEW', cat: 'bag', symbol: 'PP', img: '' },
  { id: 4, brand: 'PHILPHIL', name: '필필 모노그램 미니 숄더백', sub: '레더 / 베이지', price: '195,000', original: '260,000', badge: 'NEW', cat: 'bag', symbol: 'PP', img: '' },
  { id: 5, brand: 'PHILPHIL', name: '필필 토트백 25', sub: '토고 레더 / 골드 하드웨어', price: '510,000', original: '680,000', badge: 'HOT', cat: 'bag', symbol: 'PP', img: '' },
  { id: 6, brand: 'PHILPHIL', name: '필필 레이디 백 미디엄', sub: '캔나쥬 램스킨', price: '255,000', original: '340,000', badge: 'NEW', cat: 'bag', symbol: 'PP', img: '' },
  { id: 7, brand: 'PHILPHIL', name: '필필 나일론 숄더백', sub: '나일론 / 로고 디테일', price: '172,000', original: '230,000', badge: 'NEW', cat: 'bag', symbol: 'PP', img: '' },
  { id: 8, brand: 'PHILPHIL', name: '필필 소프트 숄더백', sub: '스무스 레더 / 블랙', price: '240,000', original: '320,000', badge: 'NEW', cat: 'bag', symbol: 'PP', img: '' },
  { id: 22, brand: 'PHILPHIL', name: '필필 패딩 테크 백', sub: '나일론 / 블랙', price: '202,000', original: '270,000', badge: 'NEW', cat: 'bag', symbol: 'PP', img: '' },
  // ===== 신발 (SHOES) =====
  { id: 9, brand: 'PHILPHIL', name: '필필 남성 퍼 부츠', sub: '스웨이드 / 블랙', price: '157,000', original: '210,000', badge: 'NEW', cat: 'shoes', symbol: 'PP', img: '' },
  { id: 10, brand: 'PHILPHIL', name: '필필 바운싱 스니커즈', sub: '카프스킨 스웨이드 / 화이트', price: '217,000', original: '290,000', badge: 'HOT', cat: 'shoes', symbol: 'PP', img: '' },
  // ===== 의류 (CLOTHING) =====
  { id: 11, brand: 'PHILPHIL', name: '필필 남성 다운 재킷', sub: '구스다운 / 체크', price: '232,000', original: '310,000', badge: 'NEW', cat: 'clothing', symbol: 'PP', img: '' },
  { id: 12, brand: 'PHILPHIL', name: '필필 남성 다운 패딩', sub: '구스다운 / 블랙', price: '247,000', original: '330,000', badge: 'NEW', cat: 'clothing', symbol: 'PP', img: '' },
  { id: 13, brand: 'PHILPHIL', name: '필필 유니버시티 프린트 티셔츠', sub: '코튼 / 화이트·블랙', price: '71,000', original: '95,000', badge: 'BEST', cat: 'clothing', symbol: 'PP', img: '' },
  { id: 14, brand: 'PHILPHIL', name: '필필 자수 로고 티셔츠', sub: '코튼 / 화이트', price: '73,000', original: '98,000', badge: 'NEW', cat: 'clothing', symbol: 'PP', img: '' },
  // ===== 악세서리 (ACC) =====
  { id: 15, brand: 'PHILPHIL', name: '필필 남녀 블랙 버킷햇', sub: 'Unisex Black Bucket Hat', price: '64,000', original: '85,000', badge: 'NEW', cat: 'acc', symbol: 'PP', img: '' },
  { id: 21, brand: 'PHILPHIL', name: '필필 페이퍼 체인 팔찌', sub: '실버 / 7인치', price: '112,000', original: '150,000', badge: 'NEW', cat: 'acc', symbol: 'PP', img: '' },
  // ===== 시계 (WATCH) =====
  { id: 16, brand: 'PHILPHIL', name: '필필 크로노그래프 시계', sub: '블랙 다이얼 / 세라믹 베젤', price: '337,000', original: '450,000', badge: 'NEW', cat: 'watch', symbol: 'PP', img: '' },
  { id: 17, brand: 'PHILPHIL', name: '필필 다이버 시계', sub: '블랙 다이얼 / 스틸 브레이슬릿', price: '360,000', original: '480,000', badge: 'BEST', cat: 'watch', symbol: 'PP', img: '' },
  { id: 18, brand: 'PHILPHIL', name: '필필 씨마스터 라인 시계', sub: '스틸 / 블루 다이얼', price: '292,000', original: '390,000', badge: 'NEW', cat: 'watch', symbol: 'PP', img: '' },
  // ===== 지갑/벨트 (WALLET/BELT) =====
  { id: 19, brand: 'PHILPHIL', name: '필필 모노그램 슬림 월렛', sub: '캔버스 / 카드지갑', price: '135,000', original: '180,000', badge: 'BEST', cat: 'wallet', symbol: 'PP', img: '' },
  { id: 20, brand: 'PHILPHIL', name: '필필 시그니처 벨트', sub: '블랙 레더 / 더블 버클', price: '90,000', original: '120,000', badge: 'BEST', cat: 'belt', symbol: 'PP', img: '' },
];
