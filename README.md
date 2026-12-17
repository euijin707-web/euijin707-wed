# 바람상점

## 소개

바람상점은 상품 목록을 보고, 상품을 검색하고, 장바구니에 담아 합계를 확인하는 교육용 쇼핑몰입니다. 실제 결제 기능은 없고 개인정보를 저장하지 않습니다.

## 파일 역할

| 파일 | 역할 |
| --- | --- |
| `README.md` | 프로젝트 소개, 실행 방법, 파일 역할을 안내합니다. |
| `.env.example` | 환경 변수 예시를 제공합니다. 실제 값은 비어 있습니다. |
| `.github/copilot-instructions.md` | Copilot이 따를 프로젝트 작업 규칙을 안내합니다. |
| `.github/workflows/ci.yml` | GitHub Actions에서 테스트하고, `main`에 push되면 GitHub Pages에 배포합니다. |
| `.gitignore` | `node_modules/`와 `.env`를 Git에서 제외합니다. |
| `app.js` | 상품과 장바구니 화면, 검색, 저장 동작을 연결합니다. |
| `cart.js` | 장바구니 수량과 상품 합계, 배송비를 계산합니다. |
| `docs/비밀값_점검표.md` | 저장소의 비밀값 점검 결과를 기록합니다. |
| `docs/장애보고서_v2.md` | 수량 입력 장애의 증상과 확인이 필요한 내용을 기록합니다. |
| `images/mug_photo.png` | 머그컵 상품 이미지입니다. |
| `images/note_photo.png` | 노트 상품 이미지입니다. |
| `images/pouch_photo.png` | 파우치 상품 이미지입니다. |
| `index.html` | 쇼핑몰 페이지의 HTML 구조입니다. |
| `package.json` | 프로젝트 정보와 실행·테스트 명령을 정의합니다. |
| `products.json` | 상품 ID, 이름, 가격을 담고 있습니다. |
| `search.js` | 상품 이름 검색을 처리합니다. |
| `storage.js` | 장바구니를 브라우저 저장 공간에 저장하고 불러옵니다. |
| `style.css` | 쇼핑몰 화면의 모양을 지정합니다. |
| `tests/cart.test.mjs` | 장바구니와 가격 계산을 테스트합니다. |
| `tests/search.test.mjs` | 상품 검색을 테스트합니다. |
| `tests/storage.test.mjs` | 장바구니 저장과 복원을 테스트합니다. |

## 준비

- Windows
- VS Code
- Node.js 22 이상
- Git

## 실행

VS Code Copilot에게 다음과 같이 요청할 수 있습니다.

> 이 쇼핑몰을 내 컴퓨터에서 볼 수 있게 띄워 줘

또는 VS Code 터미널에서 다음 명령을 실행하고, 터미널에 표시된 로컬 서버 주소를 여세요.

```powershell
npm start
```

PowerShell이 `npm` 실행을 막으면 `npm.cmd start`를 사용하세요. `index.html`을 더블클릭해서 열지 마세요.

## 테스트

VS Code 터미널에서 실행합니다.

```powershell
npm test
```

테스트는 총 20개입니다. PowerShell이 `npm` 실행을 막으면 다음 명령을 사용하세요.

```powershell
npm.cmd test
```

## 배포

배포 대상: Azure Static Web Apps

- 앱 위치: 확인 필요
- 출력 위치: 확인 필요
- `skip_app_build`: 확인 필요
- 배포 주소: 확인 필요

현재 `.github/workflows/`에는 Azure Static Web Apps 배포 설정 파일이 없습니다. 저장소에 있는 `ci.yml`은 GitHub Pages 배포 설정이며, 업로드 경로는 `.`입니다. 이 값은 Azure의 앱 위치나 출력 위치를 뜻하지 않습니다.

## 장애 사례

[장애 보고서 v2](docs/장애보고서_v2.md)

## 한계

실제 결제, 회원 기능, 주문 접수 기능은 없습니다. 브라우저에 표시되는 합계는 보여 주기용입니다. 실제 서비스에서는 서버에서 상품 가격과 합계를 다시 계산해야 합니다.
