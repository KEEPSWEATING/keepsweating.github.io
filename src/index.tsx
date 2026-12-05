import { Hono } from 'hono'
import { renderer } from './renderer'

const app = new Hono()

app.use(renderer)

app.get('/', (c) => {
  return c.render(
    <>
      <header class="site-header">
        <a class="brand" href="#top" aria-label="KEEP SWEATING 홈">
          <span class="brand-mark" aria-hidden="true">K</span>
          <span class="brand-name">KEEP<span>SWEATING</span></span>
        </a>
        <button class="menu-toggle" aria-label="메뉴 열기" aria-expanded="false" aria-controls="primary-navigation">
          <span></span><span></span>
        </button>
        <nav id="primary-navigation" class="primary-navigation" aria-label="주요 메뉴">
          <a href="#features">멤버 혜택</a>
          <a href="#gym">GYM 파트너</a>
          <a href="#faq">자주 묻는 질문</a>
          <a class="nav-cta" href="#contact">도입 문의 <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <main id="top">
        <section class="hero" aria-labelledby="hero-title">
          <div class="hero-image" role="img" aria-label="운동에 몰입하는 피트니스 회원"></div>
          <div class="hero-shade"></div>
          <div class="hero-content">
            <p class="eyebrow"><span class="status-dot"></span> YOUR GYM. YOUR NEXT LEVEL.</p>
            <h1 id="hero-title">운동에만<br />집중하세요<span class="lime-dot">.</span></h1>
            <p class="hero-copy">기록부터 루틴, 혼잡도까지.<br />당신의 GYM에 딱 맞는 피트니스 앱.</p>
            <div class="hero-actions">
              <a class="button button-lime" href="#features">KEEP SWEATING 알아보기 <span aria-hidden="true">↗</span></a>
              <a class="text-link" href="#gym">우리 GYM에 도입하기 <span aria-hidden="true">→</span></a>
            </div>
          </div>
          <div class="hero-side-label">TRAIN SMARTER / SWEAT HARDER</div>
          <div class="hero-index"><span>01</span> / 04</div>
          <div class="hero-card">
            <div class="hero-card-top"><span>오늘의 운동</span><span class="live-tag"><i></i> 진행 중</span></div>
            <strong>하체 · 근력</strong>
            <div class="hero-card-bottom"><span>4개 운동</span><span>예상 48분</span><span class="card-arrow">↗</span></div>
          </div>
          <div class="scroll-cue"><span></span> SCROLL TO EXPLORE</div>
        </section>

        <section class="intro section-wrap" aria-label="서비스 소개">
          <p class="section-kicker">BUILT AROUND YOUR GYM</p>
          <div class="intro-copy"><h2>어디서나 똑같은 앱 말고,<br /><span>내가 다니는 GYM에 맞게.</span></h2><p>다니는 GYM의 기구와 공간, 내 운동 목표까지 이해하는 앱. 프리미엄 운동 경험을 이제 회원이라면 누구나 무료로 누리세요.</p></div>
          <div class="intro-stamp" aria-hidden="true"><span>MOVE</span><b>BETTER</b><span>EVERY DAY</span></div>
        </section>

        <section id="features" class="features section-wrap" aria-labelledby="features-title">
          <div class="section-heading"><div><p class="section-kicker">MADE FOR YOUR EVERY REP</p><h2 id="features-title">더 똑똑하게,<br /><span>더 나답게.</span></h2></div><p class="section-note">운동의 시작부터 마지막 한 세트까지.<br />목표에 도달하는 과정을 함께합니다.</p></div>
          <div class="feature-grid">
            <article class="feature-card feature-card-tall">
              <div class="feature-visual visual-record"><span class="visual-label">01 / PROGRESS</span><div class="chart-panel"><div class="chart-title">벤치프레스 <small>최근 8주</small></div><div class="chart-value">60 <small>kg</small><span>+12.5%</span></div><svg viewBox="0 0 300 96" role="img" aria-label="8주간 벤치프레스 기록 상승 그래프"><path class="chart-fill" d="M0 80 C35 78 37 60 73 64 S112 46 145 52 S181 30 211 38 S255 12 300 8 V96 H0Z"/><path class="chart-line" d="M0 80 C35 78 37 60 73 64 S112 46 145 52 S181 30 211 38 S255 12 300 8"/></svg><div class="chart-weeks"><span>1주</span><span>2주</span><span>4주</span><span>6주</span><span>8주</span></div></div></div>
              <div class="feature-copy"><span class="feature-number">01</span><h3>성장이 보이는<br />운동 기록</h3><p>무게, 횟수, 세트까지 간편하게. 쌓이는 기록이 다음 목표를 알려줘요.</p><a href="#contact" aria-label="운동 기록 더 알아보기">↗</a></div>
            </article>
            <article class="feature-card">
              <div class="feature-visual visual-routine"><span class="visual-label">02 / YOUR ROUTINE</span><div class="routine-list"><div class="routine-head"><span>MONDAY · PUSH</span><b>오늘의 루틴</b></div><div><i>01</i><span>체스트 프레스</span><b>4 × 10</b></div><div><i>02</i><span>인클라인 덤벨 프레스</span><b>3 × 12</b></div><div><i>03</i><span>케이블 플라이</span><b>3 × 12</b></div><div class="routine-foot"><span>루틴 완성도</span><b>3 / 5</b></div></div></div>
              <div class="feature-copy"><span class="feature-number">02</span><h3>내 목표에 맞춘<br />나만의 루틴</h3><p>일정과 컨디션에 맞춰 운동 계획을 만들고 꾸준히 이어가세요.</p><a href="#contact" aria-label="나만의 루틴 더 알아보기">↗</a></div>
            </article>
            <article class="feature-card">
              <div class="feature-visual visual-coach"><span class="visual-label">03 / AI COACH</span><div class="coach-orbit"><span class="orbit-ring"></span><span class="orbit-core">AI</span><span class="orbit-node node-one">+2.5kg</span><span class="orbit-node node-two">회복 ↑</span><span class="orbit-node node-three">꾸준함</span></div><p class="coach-quote">“이번 주 페이스가 좋아요.<br /><b>다음 세트는 2.5kg 올려볼까요?</b>”</p></div>
              <div class="feature-copy"><span class="feature-number">03</span><h3>데이터로 코칭하는<br />AI 피드백</h3><p>운동 패턴을 분석해 지금 내게 필요한 다음 스텝을 제안해요.</p><a href="#contact" aria-label="AI 코칭 더 알아보기">↗</a></div>
            </article>
          </div>
        </section>

        <section class="gym-map" aria-labelledby="map-title">
          <div class="map-grid-bg" aria-hidden="true"></div>
          <div class="map-content"><p class="section-kicker">YOUR GYM, IN REAL TIME</p><h2 id="map-title">기다림은 줄이고,<br />운동의 흐름은 <span>이어가고.</span></h2><p>내 GYM의 실시간 혼잡도와 기구별 대기 현황을 한눈에. 비어 있는 대체 기구와 다음 이동 경로까지 똑똑하게 안내해요.</p><a class="button button-dark" href="#contact">스마트한 운동 경험 보기 <span aria-hidden="true">↗</span></a><div class="map-points"><div><b>01</b><span>실시간 기구 현황</span></div><div><b>02</b><span>대기 인원 & 시간</span></div><div><b>03</b><span>대체 운동 & 동선</span></div></div></div>
          <div class="map-demo" aria-label="체육관 실시간 미니맵 예시">
            <div class="map-demo-head"><div><span class="mini-dot"></span> STUDIO GYM <small>실시간 현황</small></div><span class="map-menu">···</span></div>
            <div class="gym-floor"><div class="floor-label">2F · FREE WEIGHT</div><div class="zone zone-cardio"><small>CARDIO</small><span class="machine machine-free">러닝머신</span><span class="machine machine-free">사이클</span></div><div class="zone zone-weights"><small>FREE WEIGHT</small><span class="machine machine-busy">스미스 머신 <b>대기 2명</b></span><span class="machine machine-open">벤치프레스 <b>사용 가능</b></span><span class="machine machine-free">덤벨 존</span></div><div class="zone zone-cable"><small>MACHINE</small><span class="machine machine-busy">케이블 <b>대기 1명</b></span><span class="machine machine-open">레그 프레스 <b>사용 가능</b></span></div><svg class="route-line" viewBox="0 0 420 250" aria-hidden="true"><path d="M85 210 C110 190 140 200 164 165 S220 132 258 146 S300 118 330 80"/><circle cx="85" cy="210" r="5"/><circle cx="330" cy="80" r="5"/></svg><span class="you-pin">YOU ARE HERE</span></div>
            <div class="map-demo-foot"><span><i class="key-free"></i> 여유</span><span><i class="key-open"></i> 사용 가능</span><span><i class="key-busy"></i> 대기 중</span><b>최적 동선 <em>3분</em></b></div>
          </div>
          <span class="map-side-note">LESS WAITING. MORE LIFTING.</span>
        </section>

        <section class="how section-wrap" aria-labelledby="how-title">
          <div class="section-heading"><div><p class="section-kicker">SIMPLE FOR MEMBERS</p><h2 id="how-title">시작은 간단하게,<br /><span>운동은 제대로.</span></h2></div><p class="section-note">복잡한 가입 절차도, 추가 구독료도 없이<br />내 GYM과 연결하면 바로 시작할 수 있어요.</p></div>
          <div class="steps"><article><span>01</span><div class="step-icon">＋</div><h3>내 GYM 찾기</h3><p>KEEP SWEATING을 지원하는<br />GYM을 검색하세요.</p></article><article><span>02</span><div class="step-icon">↗</div><h3>회원 인증하기</h3><p>다니는 GYM의 회원이라면<br />간편하게 연결 완료.</p></article><article><span>03</span><div class="step-icon">✳</div><h3>오늘 운동 시작</h3><p>프리미엄 기능을 무료로,<br />나만의 페이스로 즐기세요.</p></article></div>
        </section>

        <section id="gym" class="gym-section" aria-labelledby="gym-title">
          <div class="gym-photo"></div><div class="gym-overlay"></div>
          <div class="gym-copy"><p class="section-kicker">FOR GYM OWNERS</p><h2 id="gym-title">회원의 만족이<br />GYM의 <span>성장</span>이 되도록.</h2><p>출결·회원 관리부터 앱 내 회원권 결제까지. 실제 이용 데이터와 리뷰로 회원이 사랑하는 GYM을 만들어보세요.</p><a class="button button-lime" href="#contact">파트너십 문의하기 <span aria-hidden="true">↗</span></a></div>
          <div class="gym-benefits"><div><span>01</span><b>한곳에서 관리</b><small>회원 · 출결 · 회원권</small></div><div><span>02</span><b>데이터로 발견</b><small>기구별 이용 · 리뷰 분석</small></div><div><span>03</span><b>더 나은 투자</b><small>회원이 원하는 공간</small></div></div>
          <div class="gym-bottom-note">BETTER GYM. BETTER COMMUNITY.</div>
        </section>

        <section id="faq" class="faq-section section-wrap" aria-labelledby="faq-title">
          <div class="faq-heading"><p class="section-kicker">GOOD TO KNOW</p><h2 id="faq-title">궁금한 점이<br /><span>있으신가요?</span></h2><p>더 알고 싶은 내용이 있다면<br />언제든 편하게 문의해주세요.</p><a class="text-link" href="mailto:hello@keepsweating.kr">문의하기 <span aria-hidden="true">↗</span></a></div>
          <div class="faq-list"><details><summary>KEEP SWEATING은 정말 무료인가요?<span></span></summary><p>네. KEEP SWEATING을 도입한 GYM의 회원이라면 운동 기록, 루틴, AI 피드백 등 앱의 주요 기능을 추가 구독료 없이 이용할 수 있어요.</p></details><details><summary>어떤 GYM에서 사용할 수 있나요?<span></span></summary><p>KEEP SWEATING 파트너 GYM에서 사용할 수 있습니다. 내 GYM의 도입 여부는 앱에서 검색하거나 GYM에 직접 문의해주세요.</p></details><details><summary>GYM은 어떻게 도입할 수 있나요?<span></span></summary><p>회원 수와 보유 기구 등 GYM의 운영 환경에 맞춰 합리적인 구독 플랜을 안내해드립니다. 아래 도입 문의를 통해 편하게 상담을 신청해주세요.</p></details><details><summary>GYM에 있는 기구별 운동법도 볼 수 있나요?<span></span></summary><p>네. 파트너 GYM에서 보유한 기구에 맞춘 운동법 콘텐츠를 제공해 회원이 실제 운동 공간을 더 잘 활용하도록 돕습니다.</p></details></div>
        </section>

        <section id="contact" class="final-cta" aria-labelledby="cta-title"><div class="cta-noise" aria-hidden="true"></div><p class="section-kicker">LET'S KEEP SWEATING</p><h2 id="cta-title">다음 레벨을 향해,<br /><span>함께 움직여요.</span></h2><p>회원에게는 더 나은 운동 경험을,<br />GYM에는 지속 가능한 성장을.</p><a class="button button-dark" href="mailto:hello@keepsweating.kr?subject=KEEP%20SWEATING%20도입%20문의">우리 GYM 도입 문의하기 <span aria-hidden="true">↗</span></a><div class="cta-orbit orbit-a"></div><div class="cta-orbit orbit-b"></div></section>
      </main>

      <footer class="site-footer"><a class="brand footer-brand" href="#top"><span class="brand-mark" aria-hidden="true">K</span><span class="brand-name">KEEP<span>SWEATING</span></span></a><p>GYM을 최고로, 운동을 더 효율적으로.</p><div class="footer-bottom"><span>© 2026 KEEP SWEATING. ALL RIGHTS RESERVED.</span><a href="mailto:hello@keepsweating.kr">CONTACT ↗</a><a href="#top">BACK TO TOP ↑</a></div></footer>
      <script src="/static/app.js" defer></script>
    </>
  )
})

export default app
