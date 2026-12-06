# 정일화 포트폴리오

C#/.NET 실무 경험과 개인 프로젝트를 한곳에서 살펴볼 수 있도록 만든 정적 웹 포트폴리오입니다. 이력서의 기술 목록만 나열하는 대신, 프로젝트의 목적·기술 구성·구현 범위를 직접 확인할 수 있게 구성했습니다. 회사 업무에서 다룬 제품 개발과 개인 프로젝트를 구분해 보여주는 것을 목표로 합니다.

## 왜 이 포트폴리오를 만들었나요?

전자상거래 업무용 Windows 애플리케이션 개발, 외부 판매 채널 통합, 반복 업무 자동화와 레거시 개선 경험을 프로젝트 사례와 연결해 소개하기 위해 만들었습니다. 최근 개인 프로젝트에서 확장하고 있는 웹 애플리케이션, 데이터베이스, 컨테이너, AI 개발 도구 경험도 함께 볼 수 있습니다.

방문자가 먼저 개발자와 대표 프로젝트를 빠르게 파악하고, 관심 있는 프로젝트를 열어 구체적인 구현 범위와 사용 기술을 살펴볼 수 있도록 했습니다. 실무 경력과 개인 학습·실험 프로젝트를 분리해 경험의 성격도 구별합니다.

## 왜 두 가지 표현 방식을 사용하나요?

- 기본 프로필 페이지는 대표 프로젝트, 다른 프로젝트, 개발자 소개를 순서대로 보여주는 익숙한 형식입니다.
- `?view=linkedin` 프로필은 프로필 카드, 소개, 프로젝트, 기술 태그를 한눈에 훑을 수 있는 간결한 대안입니다.
- Orbital 페이지는 프로젝트를 중심 노드 주변에 배치해 포트폴리오를 탐색하게 합니다. 노드를 선택하면 프로젝트 미리보기와 상세 정보를 열 수 있습니다.

요약 중심의 소개와 시각적인 프로젝트 탐색을 함께 제공하되, 두 페이지가 프로젝트 데이터를 따로 관리하지 않도록 공통 JSON을 사용합니다.

## 사이트와 아키텍처

이 저장소에는 Vite의 다중 페이지 빌드에 포함되는 두 개의 HTML 진입점이 있습니다. 두 페이지 모두 React에서 렌더링하며, 별도 서버나 데이터베이스 없이 정적 파일로 배포합니다.

| 사이트 | 진입점 | 구성 |
| --- | --- | --- |
| 기본 포트폴리오 | `index.html` → `src/home.jsx` | `PortfolioData`가 JSON을 불러와 형식을 확인한 뒤 `ProfilePage`에 전달합니다. 기본 화면은 프로젝트 소개와 개발자 정보를 보여주며, `?view=linkedin`에서는 `LinkedInProfile`을 렌더링합니다. |
| Orbital 프로젝트 탐색기 | `orbital-portfolio.html` → `src/orbit.jsx` | 같은 `PortfolioData`를 통해 프로젝트를 받은 뒤 `OrbitalApp`이 노드와 미리보기를 표시합니다. 노드 상세 화면은 `ProjectPreview`와 `ProjectDetails`가 담당합니다. |

기본 포트폴리오의 대표 프로젝트 미리보기에도 같은 `OrbitalApp` 컴포넌트를 삽입합니다. 따라서 단독 Orbital 페이지와 포트폴리오 안의 미리보기가 동일한 데이터와 탐색 UI를 공유합니다.

```mermaid
flowchart TD
    JSON[public/data/portfolio.json] --> Loader[PortfolioData: fetch 및 형식 검증]
    Loader --> Home[index.html → home.jsx]
    Home --> Profile[ProfilePage: 기본 프로필]
    Home --> LinkedIn[LinkedInProfile: ?view=linkedin]
    Profile --> Embedded[FeaturedProject 안의 OrbitalApp]
    Loader --> Orbital[orbital-portfolio.html → orbit.jsx → OrbitalApp]
    Embedded --> Preview[ProjectPreview → ProjectDetails]
    Orbital --> Preview
    Build[Vite 다중 페이지 빌드] --> Pages[GitHub Pages 정적 배포]
```

### 데이터와 빌드

- 프로필, 기술 목록, 대표 프로젝트와 Orbital 노드 데이터는 `public/data/portfolio.json`에서 관리합니다.
- `src/PortfolioData.jsx`가 JSON을 가져와 필수 필드와 데이터 형식을 확인한 후 각 페이지에 전달합니다.
- `vite.config.js`가 `index.html`과 `orbital-portfolio.html`을 함께 빌드합니다. 상대 경로를 사용해 프로젝트 하위 경로에서도 정적 자산을 찾도록 설정되어 있습니다.
- `.github/workflows/pages.yml`은 `main` 브랜치 푸시 또는 수동 실행 때 의존성을 설치하고 빌드한 다음 결과물을 GitHub Pages에 배포합니다.

## 프로젝트 구조

```text
index.html                    기본 프로필 페이지
orbital-portfolio.html        Orbital 탐색기 페이지
public/data/portfolio.json    페이지에서 공유하는 포트폴리오 데이터
src/home.jsx                  기본 페이지 진입점
src/orbit.jsx                 Orbital 페이지 진입점
src/profile/                  프로필·프로젝트 소개 화면
src/orbital/                  노드 탐색, 미리보기, 상세 화면
.github/workflows/pages.yml   GitHub Pages 빌드 및 배포
```

## 로컬 실행

```bash
npm ci
npm run dev
```

프로덕션 빌드는 `npm run build`로 만들고, 결과물은 `dist/`에 생성됩니다. 빌드 결과를 로컬에서 확인하려면 `npm run preview`를 실행합니다.
