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
          <a href="#features">회원용</a>
          <a href="#gym">운영자용</a>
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
            <p class="hero-copy"><span class="sentence">운동 기록부터 루틴과 혼잡도까지, 한곳에서 관리할 수 있어요.</span><span class="sentence">당신의 GYM에 딱 맞는 피트니스 앱입니다.</span></p>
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
          <div class="intro-copy"><h2>어디서나 똑같은 앱 말고,<br /><span>내가 다니는 GYM에 맞게.</span></h2><p><span class="sentence">다니는 GYM의 기구와 공간, 내 운동 목표까지 이해하는 앱입니다.</span><span class="sentence">프리미엄 운동 경험을 회원이라면 누구나 무료로 누릴 수 있어요.</span></p></div>
          <div class="intro-stamp" aria-hidden="true"><span>MOVE</span><b>BETTER</b><span>EVERY DAY</span></div>
        </section>

        <section id="features" class="features section-wrap" aria-labelledby="features-title">
          <div class="section-heading"><div><p class="section-kicker">FOR GYM MEMBERS · 회원용 서비스</p><h2 id="features-title">기록은 더 쉽게,<br /><span>운동은 더 나답게.</span></h2></div><p class="section-note"><span class="sentence">운동을 이어가는 회원을 위한 앱입니다.</span><span class="sentence">기록과 루틴, 기구 가이드를 한곳에서 확인하세요.</span></p></div>
          <div class="member-showcase-grid">
            <article class="member-showcase-card">
              <div class="member-screenshot-frame"><span class="screenshot-tag">01 / TODAY'S WORKOUT</span><img src="/static/screenshots/member-workout-home.png" alt="오늘의 3분할 운동 루틴과 세트 구성을 보여주는 앱 홈 화면" loading="lazy" decoding="async" /></div>
              <div class="member-showcase-copy"><span class="feature-number">01</span><h3>오늘 할 운동이<br />한눈에 보여요</h3><p><span class="sentence">내 루틴과 운동 순서를 확인하고, 망설임 없이 첫 세트를 시작하세요.</span></p></div>
            </article>
            <article class="member-showcase-card">
              <div class="member-screenshot-frame"><span class="screenshot-tag">02 / TRAINING DIARY</span><img src="/static/screenshots/member-training-diary.png" alt="주간 운동 볼륨과 종목별 기록을 확인하는 운동 다이어리 화면" loading="lazy" decoding="async" /></div>
              <div class="member-showcase-copy"><span class="feature-number">02</span><h3>쌓이는 기록이<br />성장의 기준이 되도록</h3><p><span class="sentence">운동별 무게와 세트를 기록하고, 점진적 과부하를 꾸준히 확인하세요.</span></p></div>
            </article>
            <article class="member-showcase-card">
              <div class="member-screenshot-frame"><span class="screenshot-tag">03 / GYM-SPECIFIC GUIDE</span><img src="/static/screenshots/member-equipment-list.png" alt="실제 GYM 기구별 사용 여부와 대기 시간을 확인하는 화면" loading="lazy" decoding="async" /></div>
              <div class="member-showcase-copy"><span class="feature-number">03</span><h3>내 GYM 기구에 맞춘<br />운동 가이드</h3><p><span class="sentence">우리 센터에 있는 기구의 사용법과 이용 현황을 바로 확인하세요.</span></p></div>
            </article>
          </div>
        </section>

        <section class="gym-map" aria-labelledby="map-title">
          <div class="map-grid-bg" aria-hidden="true"></div>
          <div class="map-content"><p class="section-kicker">MEMBER BENEFIT · GYM NOW</p><h2 id="map-title">기다림은 줄이고,<br />운동의 흐름은 <span>이어가고.</span></h2><p><span class="sentence">센터 혼잡도와 부위별 대기 현황을 한눈에 확인하세요.</span><span class="sentence">기구가 붐비면 대체 운동과 다음 이동 경로를 안내해요.</span></p><div class="map-points"><div><b>01</b><span>센터 혼잡도</span></div><div><b>02</b><span>기구별 대기</span></div><div><b>03</b><span>대체 운동</span></div></div></div>
          <div class="member-live-screens" aria-label="실제 앱의 GYM 혼잡도와 운동 동선 화면">
            <figure class="live-screen-main"><img src="/static/screenshots/member-gym-traffic.png" alt="GYM NOW 화면에서 부위별 혼잡도와 사용 중인 기구 현황을 확인하는 모습" loading="lazy" decoding="async" /><figcaption>GYM NOW · 부위별 실시간 혼잡도</figcaption></figure>
            <div class="live-screen-stack"><figure><img src="/static/screenshots/member-zones.png" alt="센터 내 운동 구역별 이용 수와 대기 인원을 보여주는 화면" loading="lazy" decoding="async" /><figcaption>운동 구역별 이용 상황</figcaption></figure><figure><img src="/static/screenshots/member-equipment-list.png" alt="벤치프레스 등 기구별 대기 인원과 바로 사용 가능한 대체 기구 목록" loading="lazy" decoding="async" /><figcaption>기구 대기 및 대체 운동</figcaption></figure></div>
          </div>
          <span class="map-side-note">LESS WAITING. MORE LIFTING.</span>
        </section>

        <section class="how section-wrap" aria-labelledby="how-title">
          <div class="section-heading"><div><p class="section-kicker">SIMPLE FOR MEMBERS</p><h2 id="how-title">시작은 간단하게,<br /><span>운동은 제대로.</span></h2></div><p class="section-note"><span class="sentence">복잡한 가입 절차나 추가 구독료는 없습니다.</span><span class="sentence">내 GYM과 연결하면 바로 시작할 수 있어요.</span></p></div>
          <div class="steps"><article><span>01</span><div class="step-icon">＋</div><h3>내 GYM 찾기</h3><p><span class="sentence">KEEP SWEATING을 지원하는 GYM을 검색하세요.</span></p></article><article><span>02</span><div class="step-icon">↗</div><h3>회원 인증하기</h3><p><span class="sentence">해당 GYM의 회원인지 확인하면 연결이 완료돼요.</span></p></article><article><span>03</span><div class="step-icon">✳</div><h3>오늘 운동 시작</h3><p><span class="sentence">프리미엄 기능을 무료로 이용하며, 나만의 페이스로 운동하세요.</span></p></article></div>
        </section>

        <section id="gym" class="gym-section" aria-labelledby="gym-title">
          <div class="gym-owner-intro"><p class="section-kicker">FOR GYM OWNERS · GYM 운영자용 서비스</p><h2 id="gym-title">운영은 더 간편하게,<br />성장은 <span>데이터답게.</span></h2><p><span class="sentence">회원 관리와 회원권 매출, 기구별 이용 현황을 한곳에서 확인하세요.</span><span class="sentence">실제 회원 데이터를 바탕으로 더 나은 GYM을 운영할 수 있어요.</span></p><a class="button button-lime" href="#contact">파트너십 문의하기 <span aria-hidden="true">↗</span></a></div>
          <div class="gym-owner-gallery" aria-label="GYM 운영자용 관리 화면">
            <figure class="owner-shot owner-shot-dashboard"><img src="/static/screenshots/gym-ops-dashboard.png" alt="실시간 입장 인원, 기구 가동률, Plan B 전환과 이탈 위기 회원을 확인하는 운영 현황 대시보드" loading="lazy" decoding="async" /><figcaption><span>01 / OPERATIONS</span><b>한눈에 보는 운영 현황</b></figcaption></figure>
            <figure class="owner-shot"><img src="/static/screenshots/gym-member-management.png" alt="회원 상태와 출석, 만료일, 결제를 관리하는 회원 관리 화면" loading="lazy" decoding="async" /><figcaption><span>02 / MEMBERS</span><b>회원 · 출결 관리</b></figcaption></figure>
            <figure class="owner-shot"><img src="/static/screenshots/gym-membership-sales.png" alt="회원권 상품과 매출, 결제 상태를 관리하는 화면" loading="lazy" decoding="async" /><figcaption><span>03 / MEMBERSHIP</span><b>회원권 · 매출 관리</b></figcaption></figure>
            <figure class="owner-shot owner-shot-equipment"><img src="/static/screenshots/gym-equipment-management.png" alt="기구별 사용 상태와 대기 인원, 운동 가이드 영상을 관리하는 화면" loading="lazy" decoding="async" /><figcaption><span>04 / EQUIPMENT INSIGHTS</span><b>기구별 이용 데이터</b></figcaption></figure>
          </div>
          <div class="gym-benefits"><div><span>01</span><b>운영 현황을 한눈에</b><small>입장 · 출결 · 이용 상태</small></div><div><span>02</span><b>회원의 목소리를 데이터로</b><small>기구별 이용 · 리뷰 분석</small></div><div><span>03</span><b>더 나은 투자 결정</b><small>회원이 원하는 공간</small></div></div>
          <div class="gym-bottom-note">BETTER GYM. BETTER COMMUNITY.</div>
        </section>

        <section id="faq" class="faq-section section-wrap" aria-labelledby="faq-title">
          <div class="faq-heading"><p class="section-kicker">GOOD TO KNOW</p><h2 id="faq-title">궁금한 점이<br /><span>있으신가요?</span></h2><p><span class="sentence">더 알고 싶은 내용이 있다면 언제든 편하게 문의해주세요.</span></p><a class="text-link" href="mailto:hello@keepsweating.kr">문의하기 <span aria-hidden="true">↗</span></a></div>
          <div class="faq-list"><details><summary>KEEP SWEATING은 정말 무료인가요?<span></span></summary><p><span class="sentence">KEEP SWEATING을 도입한 GYM의 회원은 추가 구독료 없이 주요 기능을 이용할 수 있어요.</span><span class="sentence">운동 기록과 루틴, AI 피드백도 포함됩니다.</span></p></details><details><summary>어떤 GYM에서 사용할 수 있나요?<span></span></summary><p><span class="sentence">KEEP SWEATING 파트너 GYM의 회원이라면 사용할 수 있습니다.</span><span class="sentence">도입 여부는 앱에서 검색하거나 GYM에 직접 문의해주세요.</span></p></details><details><summary>GYM은 어떻게 도입할 수 있나요?<span></span></summary><p><span class="sentence">회원 수와 보유 기구 등 GYM 운영 환경에 맞는 구독 플랜을 안내해드립니다.</span><span class="sentence">아래 문의 버튼으로 편하게 상담을 신청해주세요.</span></p></details><details><summary>GYM에 있는 기구별 운동법도 볼 수 있나요?<span></span></summary><p><span class="sentence">파트너 GYM에서 보유한 기구에 맞춘 운동법 콘텐츠를 제공합니다.</span><span class="sentence">회원은 실제 운동 공간을 더 효율적으로 활용할 수 있어요.</span></p></details></div>
        </section>

        <section id="contact" class="final-cta" aria-labelledby="cta-title"><div class="cta-noise" aria-hidden="true"></div><p class="section-kicker">LET'S KEEP SWEATING</p><h2 id="cta-title">다음 레벨을 향해,<br /><span>함께 움직여요.</span></h2><p><span class="sentence">회원에게는 더 나은 운동 경험을 제공합니다.</span><span class="sentence">GYM에는 지속 가능한 성장을 지원합니다.</span></p><a class="button button-dark" href="mailto:hello@keepsweating.kr?subject=KEEP%20SWEATING%20도입%20문의">우리 GYM 도입 문의하기 <span aria-hidden="true">↗</span></a><div class="cta-orbit orbit-a"></div><div class="cta-orbit orbit-b"></div></section>
      </main>

      <footer class="site-footer"><a class="brand footer-brand" href="#top"><span class="brand-mark" aria-hidden="true">K</span><span class="brand-name">KEEP<span>SWEATING</span></span></a><p>GYM을 최고로, 운동을 더 효율적으로.</p><div class="footer-bottom"><span>© 2026 KEEP SWEATING. ALL RIGHTS RESERVED.</span><a href="mailto:hello@keepsweating.kr">CONTACT ↗</a><a href="#top">BACK TO TOP ↑</a></div></footer>
      <script src="/static/app.js" defer></script>
    </>
  )
})

export default app
