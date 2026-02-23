# 🎮 Modern & Neon Tetris (React + Spring Boot)

이 프로젝트는 현대적인 **네온 디자인**과 **글래스모피즘(Glassmorphism)** 스타일을 적용한 웹 기반 테트리스 게임입니다.
기존의 클래식한 테트리스 재미에 더해, **13종의 다양한 블록**과 전략적인 **폭탄 블록(Bomb Block)** 시스템을 추가하여 더욱 박진감 넘치는 플레이를 제공합니다.

---

## ✨ 주요 기능 (Key Features)

### 🧩 다양한 블록과 특수 기믹
- **13종의 테트로미노**: 표준 7종 블록 외에 미니 L, U자, 십자, 2칸 막대, 계단, 점 블록 등 총 13종의 다양한 모양이 등장합니다.
- **강력한 폭탄 블록 (Event-based)**: 한 번에 **3줄 이상**을 제거하면 다음 블록으로 1x1 크기의 '폭탄 블록'이 등장합니다. 착지 시 **5x5 영역**을 순식간에 파괴하며 대량의 점수를 획득할 수 있습니다.
- **하드 드롭 (Hard Drop)**: 스페이스바를 눌러 블록을 즉시 바닥으로 떨어뜨리고 고정시킬 수 있습니다.

### 🎨 디자인 및 UI/UX
- **모던 네온 디자인**: 각 블록에 부드러운 Glow 효과를 적용하여 시각적 즐거움을 더했습니다.
- **글래스모피즘**: 배경에 반투명 블러 효과를 적용하여 세련되고 고급스러운 UI를 구현했습니다.
- **실시간 스코어보드**: 현재 점수와 다음에 나올 블록을 한눈에 확인할 수 있습니다.

### 🏆 명예의 전당 (Hall of Fame)
- 게임 종료 시 닉네임을 입력하여 자신의 최고 기록을 서버에 저장할 수 있습니다.
- 상위 5개의 점수가 실시간으로 조회되어 다른 플레이어들과 경쟁할 수 있습니다.

### ⚙️ 안정적인 게임 로직
- **레벨 시스템**: 줄을 제거할수록 난이도(속도)가 서서히 증가하는 무한 모드입니다.
- **견고한 충돌 감지**: 벽 차기(Wall Kick) 및 정확한 경계 감지를 통해 부드러운 조작감을 제공합니다.
- **자동화 테스트**: 프론트엔드(Jest)와 백엔드(JUnit) 모두 핵심 로직에 대한 단위 테스트가 작성되어 있어 안정성이 검증되었습니다.

---

## 🛠 기술 스택 (Tech Stack)

### Front-end
- **React 18**: 컴포넌트 기반 UI 개발 및 커스텀 훅을 통한 상태 관리.
- **CSS-in-JS (Inline Styles)**: 동적인 스타일링 및 애니메이션 처리.
- **Jest & React Testing Library**: 훅 및 유틸리티 로직 테스트.

### Back-end
- **Spring Boot 3.x**: REST API 서버 구축.
- **Java 17 & Gradle**: 비즈니스 로직 구현 및 의존성 관리.
- **계층별 아키텍처 (Layered Architecture)**: Controller, Service, Model 계층 분리를 통한 유지보수성 확보.
- **JUnit 5**: 비즈니스 로직 및 동시성 제어 테스트.

---

## 📂 프로젝트 구조 (Project Structure)

```text
tetris/
├── backend/            # Spring Boot 소스 코드 및 설정
│   ├── src/main/java/  # 컨트롤러, 서비스, 데이터 모델
│   └── src/test/java/  # 백엔드 단위 테스트
├── frontend/           # React 소스 코드 및 컴포넌트
│   ├── src/components/ # UI 컴포넌트 (Stage, Cell, NextPreview 등)
│   ├── src/hooks/      # 게임 로직 커스텀 훅 (usePlayer, useStage 등)
│   ├── src/utils/      # 헬퍼 함수 및 테트로미노 정의
│   └── src/constants/  # 게임 설정 상수
└── package.json        # 전체 프로젝트 통합 실행 스크립트
```

---

## 🚀 실행 방법 (How to Run)

### 1. 사전 준비 (Prerequisites)
- [Node.js](https://nodejs.org/) (v18 이상 권장)
- [Java 17](https://www.oracle.com/java/technologies/downloads/#java17) 이상

### 2. 프로젝트 다운로드 및 폴더 이동
```bash
git clone <repository_url>
cd tetris
```

### 3. 백엔드 실행
터미널을 새로 열어 아래 명령어를 입력합니다.
```bash
npm run backend
# 또는
cd backend && ./gradlew bootRun
```

### 4. 프론트엔드 실행
또 다른 터미널 창을 열어 아래 명령어를 입력합니다.
```bash
npm run frontend:dev
# 또는
cd frontend && npm start
```

브라우저에서 `http://localhost:3000` 접속 후 게임을 즐기실 수 있습니다.

---

## 🎮 조작법 (Controls)

- **좌/우 방향키**: 블록 이동
- **위 방향키 (↑)**: 블록 회전
- **아래 방향키 (↓)**: 소프트 드롭 (빠르게 내리기)
- **스페이스바 (Space)**: 하드 드롭 (즉시 내리기)

---

## 🧪 테스트 실행 (Testing)

### 프론트엔드 테스트
```bash
cd frontend
npm test
```

### 백엔드 테스트
```bash
cd backend
./gradlew test
```

---

## 💡 개발 및 리팩토링 포인트
- **성능 최적화**: `React.memo`와 `useCallback`을 사용하여 불필요한 리렌더링을 방지하고 부드러운 프레임을 유지합니다.
- **데이터 일관성**: 서버와 클라이언트 양측에서 유효성 검사를 수행하며, 동시성 테스트를 통해 멀티플레이어 환경에서의 데이터 무결성을 검증했습니다.
- **확장성 있는 구조**: 블록 추가나 규칙 변경이 용이하도록 상수를 분리하고 훅 기반의 로직으로 설계했습니다.
