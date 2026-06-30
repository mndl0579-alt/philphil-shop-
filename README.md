# 필필컴퍼니 – PREMIUM REPLICA SHOP

## ⚡ 즉시 실행 방법

### 방법 1: Python 서버 (권장)
```bash
# 1. 이 폴더로 이동
cd philphil

# 2. 서버 실행
python3 server.py

# 3. 브라우저에서 자동 열림
# 또는 수동으로: http://localhost:8080
```

### 방법 2: 더블클릭
`index.html` 파일을 브라우저로 바로 드래그하거나 더블클릭

---

## 📁 파일 구조

```
philphil/
├── index.html        ← 메인 페이지
├── category.html     ← 상품 목록
├── product.html      ← 상품 상세
├── cart.html         ← 장바구니
├── notice.html       ← 공지사항
├── contact.html      ← 고객센터
├── style.css         ← 전체 스타일
├── products.js       ← 상품 데이터
├── main.js           ← 메인 스크립트
├── server.py         ← 로컬 서버
├── banner.png        ← 메인 배너 이미지
└── logo.png          ← 로고 이미지
```

## 🛠 상품 추가하기

`products.js` 파일의 `PRODUCTS` 배열에 항목 추가:
```js
{
  id: 13,
  brand: 'CHANEL',
  name: '상품명',
  sub: '색상 / 소재',
  price: '300,000',
  original: '1,000,000',
  badge: 'NEW',   // NEW / BEST / HOT / null
  cat: 'bag',     // bag / watch / wallet / belt / acc
  symbol: 'CC'    // 이미지 대신 표시될 심볼
}
```
