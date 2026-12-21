import { Hono, type Context } from 'hono'
import { renderer } from './renderer'
import privacyDocument from './legal/privacy.html?raw'
import termsDocument from './legal/terms.html?raw'

const app = new Hono()

app.use(renderer)

const legalPage = (title: string, content: string) => `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#211914">
  <meta name="description" content="${title} for KEEP SWEATING.">
  <title>${title} — KEEP SWEATING</title>
  <link rel="icon" type="image/png" href="/static/keep-sweating-logo.png?v=20261215-1">
  <link rel="stylesheet" href="/static/style.css?v=20261221-3">
</head>
<body class="legal-body">
  <header class="legal-header">
    <a class="brand footer-brand" href="/" aria-label="KEEP SWEATING home">
      <img class="brand-logo" src="/static/keep-sweating-logo.png?v=20261215-1" alt="" aria-hidden="true">
      <span class="brand-name">KEEP<span>SWEATING</span></span>
    </a>
    <a class="legal-home-link" href="/">Back to home</a>
  </header>
  <main class="legal-shell"><article class="legal-document">${content}</article></main>
  <footer class="site-footer legal-footer">
    <nav class="footer-bottom" aria-label="Legal and contact information">
      <span class="footer-legal-line">© 2026 KEEP SWEATING. All rights reserved. <span class="footer-separator" aria-hidden="true">|</span> <a href="/privacy">Privacy Policy</a> <span class="footer-separator" aria-hidden="true">|</span> <a href="/terms">Terms of Service</a> <span class="footer-separator" aria-hidden="true">|</span> contact <a href="mailto:onederful@keepsweating.fit">onederful@keepsweating.fit</a></span>
    </nav>
  </footer>
</body>
</html>`

const privacyPage = (c: Context) => c.html(legalPage('Privacy Policy', privacyDocument))
const termsPage = (c: Context) => c.html(legalPage('Terms of Service', termsDocument))

app.get('/privacy', privacyPage)
app.get('/privacy/', privacyPage)
app.get('/terms', termsPage)
app.get('/terms/', termsPage)

app.get('/', (c) => {
  return c.render(
    <>
      <header class="site-header">
        <a class="brand" href="#top" aria-label="KEEP SWEATING home" data-i18n-aria="brand.home">
          <img class="brand-logo" src="/static/keep-sweating-logo.png?v=20261215-1" alt="" aria-hidden="true" />
          <span class="brand-name">KEEP<span>SWEATING</span></span>
        </a>
        <button class="menu-toggle" aria-label="Open menu" data-i18n-aria="nav.menuOpen" aria-expanded="false" aria-controls="primary-navigation">
          <span></span><span></span>
        </button>
        <nav id="primary-navigation" class="primary-navigation" aria-label="Main navigation" data-i18n-aria="nav.aria">
          <a href="#features" data-i18n="nav.members">For Members</a>
          <a href="#gym" data-i18n="nav.owners">For Gyms</a>
          <a href="#faq" data-i18n="nav.faq">FAQ</a>
          <div class="language-picker" id="language-picker">
            <button class="language-trigger" id="language-trigger" type="button" aria-haspopup="listbox" aria-expanded="false" aria-controls="language-menu" aria-label="Language: English" data-i18n-aria="nav.language"><svg class="language-icon" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.5"/><path d="M2.7 10h14.6M10 2.5c2 2.1 3 4.6 3 7.5s-1 5.4-3 7.5c-2-2.1-3-4.6-3-7.5s1-5.4 3-7.5z"/></svg><span class="language-current" id="language-current">EN</span><svg class="language-chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="m2.5 4.5 3.5 3 3.5-3" /></svg></button>
            <div class="language-menu" id="language-menu" role="listbox" aria-label="Language options" data-i18n-aria="nav.language" hidden>
              <button type="button" class="language-option is-selected" role="option" data-language-option="en" aria-selected="true"><span>English</span><small>EN</small></button>
              <button type="button" class="language-option" role="option" data-language-option="zh" aria-selected="false"><span>中文</span><small>ZH</small></button>
              <button type="button" class="language-option" role="option" data-language-option="es" aria-selected="false"><span>Español</span><small>ES</small></button>
              <button type="button" class="language-option" role="option" data-language-option="pt" aria-selected="false"><span>Português</span><small>PT</small></button>
              <button type="button" class="language-option" role="option" data-language-option="de" aria-selected="false"><span>Deutsch</span><small>DE</small></button>
              <button type="button" class="language-option" role="option" data-language-option="fr" aria-selected="false"><span>Français</span><small>FR</small></button>
              <button type="button" class="language-option" role="option" data-language-option="ja" aria-selected="false"><span>日本語</span><small>JA</small></button>
              <button type="button" class="language-option" role="option" data-language-option="ko" aria-selected="false"><span>한국어</span><small>KO</small></button>
            </div>
          </div>
          <a class="nav-cta" href="#contact"><span data-i18n="nav.contact">Partner with us</span> <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <main id="top">
        <section class="hero" aria-labelledby="hero-title">
          <div class="hero-image" role="img" aria-label="Athlete training in a gym" data-i18n-aria="hero.imageAlt"></div>
          <div class="hero-shade"></div>
          <div class="hero-content">
            <p class="eyebrow"><span class="status-dot"></span> <span data-i18n="hero.eyebrow">YOUR GYM · YOUR NEXT LEVEL</span></p>
            <h1 id="hero-title"><span data-i18n="hero.titleOne">Train smarter.</span><br /><span class="accent-text" data-i18n="hero.titleTwo">Move stronger.</span></h1>
            <p class="hero-copy"><span class="sentence" data-i18n="hero.copyOne">Training logs, routines, and live gym insights—all in one place.</span><span class="sentence" data-i18n="hero.copyTwo">A fitness app built around your gym.</span></p>
            <div class="hero-actions">
              <a class="button button-accent" href="#features"><span data-i18n="hero.memberButton">Explore the member experience</span> <span aria-hidden="true">↗</span></a>
              <a class="text-link" href="#gym"><span data-i18n="hero.gymButton">Bring it to your gym</span> <span aria-hidden="true">→</span></a>
            </div>
          </div>
          <div class="hero-side-label" data-i18n="hero.sideLabel">TRAIN SMARTER / SWEAT HARDER</div>
          <div class="hero-index"><span>01</span> / 04</div>
          <div class="hero-card">
            <div class="hero-card-top"><span data-i18n="hero.cardTitle">TODAY'S WORKOUT</span><span class="live-tag"><i></i> <span data-i18n="hero.live">LIVE</span></span></div>
            <strong data-i18n="hero.cardWorkout">Lower body · Strength</strong>
            <div class="hero-card-bottom"><span data-i18n="hero.exerciseCount">4 exercises</span><span data-i18n="hero.duration">About 48 min</span><span class="card-arrow">↗</span></div>
          </div>
          <div class="scroll-cue"><span class="scroll-cue-line" aria-hidden="true"></span><span class="scroll-cue-label" data-i18n="hero.scroll">SCROLL TO EXPLORE</span></div>
        </section>

        <section class="intro section-wrap" aria-label="About the service" data-i18n-aria="intro.aria">
          <p class="section-kicker" data-i18n="intro.kicker">BUILT AROUND YOUR GYM</p>
          <div class="intro-copy"><h2><span class="heading-first-line" data-i18n="intro.titleOne">Not a one-size-fits-all app.</span><br /><span data-i18n="intro.titleTwo">Built for the gym you call yours.</span></h2><p><span class="sentence" data-i18n="intro.copyOne">An app that understands your gym, its equipment, and your goals.</span><span class="sentence" data-i18n="intro.copyTwo">Members enjoy a premium training experience at no extra cost.</span></p></div>
          <div class="intro-stamp" aria-hidden="true"><span>MOVE</span><b>BETTER</b><span>EVERY DAY</span></div>
        </section>

        <section id="features" class="features section-wrap" aria-labelledby="features-title">
          <div class="section-heading"><div><p class="section-kicker" data-i18n="members.kicker">FOR GYM MEMBERS · THE MEMBER EXPERIENCE</p><h2 id="features-title"><span class="heading-first-line" data-i18n="members.titleOne">Make every session count.</span><br /><span data-i18n="members.titleTwo">Train your way.</span></h2></div><p class="section-note"><span class="sentence" data-i18n="members.noteOne">A better way to stay consistent with your training.</span><span class="sentence" data-i18n="members.noteTwo">Track progress, follow routines, and learn your equipment.</span></p></div>
          <div class="member-showcase-grid">
            <article class="member-showcase-card">
              <div class="member-screenshot-frame"><span class="screenshot-tag" data-i18n="members.tagWorkout">01 / TODAY'S WORKOUT</span><img src="/static/screenshots/member-todays-routine.png" alt="Your workout plan and exercise sets for today" data-i18n-aria="members.altWorkout" loading="lazy" decoding="async" /></div>
              <div class="member-showcase-copy"><span class="feature-number">01</span><h3><span data-i18n="members.workoutTitleOne">Know today's plan</span><br /><span data-i18n="members.workoutTitleTwo">before your first rep.</span></h3><p><span class="sentence" data-i18n="members.workoutCopy">See your routine and exercise order, then start your first set with confidence.</span></p></div>
            </article>
            <article class="member-showcase-card">
              <div class="member-screenshot-frame"><span class="screenshot-tag" data-i18n="members.tagDiary">02 / TRAINING DIARY</span><img src="/static/screenshots/member-workout-diary.png" alt="Workout diary with weekly volume and exercise progress" data-i18n-aria="members.altDiary" loading="lazy" decoding="async" /></div>
              <div class="member-showcase-copy"><span class="feature-number">02</span><h3><span data-i18n="members.diaryTitleOne">Turn every log</span><br /><span data-i18n="members.diaryTitleTwo">into visible progress.</span></h3><p><span class="sentence" data-i18n="members.diaryCopy">Record weights and sets, and follow your progressive overload over time.</span></p></div>
            </article>
            <article class="member-showcase-card">
              <div class="member-screenshot-frame"><span class="screenshot-tag" data-i18n="members.tagGuide">03 / GYM-SPECIFIC GUIDE</span><img src="/static/screenshots/member-machine-guide.png" alt="Gym-specific machine usage guides for the equipment you use" data-i18n-aria="members.altGuide" loading="lazy" decoding="async" /></div>
              <div class="member-showcase-copy"><span class="feature-number">03</span><h3><span data-i18n="members.guideTitleOne">Guidance for the</span><br /><span data-i18n="members.guideTitleTwo">equipment you use.</span></h3><p><span class="sentence" data-i18n="members.guideCopy">Learn how to use the machines and equipment in your own gym.</span></p></div>
            </article>
          </div>
          <div class="member-tools-gallery" aria-label="More member app screens" data-i18n-aria="members.moreScreensAria">
            <figure class="member-tool-shot"><div class="member-tool-image"><img src="/static/screenshots/member-coaching-routines.png" alt="Personal coaching and custom workout routines" data-i18n-aria="members.altCoaching" loading="lazy" decoding="async" /></div><figcaption><span data-i18n="members.tagCoaching">04 / COACHING</span><b data-i18n="members.captionCoaching">Personal coaching & routines</b></figcaption></figure>
            <figure class="member-tool-shot"><div class="member-tool-image"><img src="/static/screenshots/member-routine-library.png" alt="A library of workout routines by training split" data-i18n-aria="members.altLibrary" loading="lazy" decoding="async" /></div><figcaption><span data-i18n="members.tagLibrary">05 / ROUTINE LIBRARY</span><b data-i18n="members.captionLibrary">Find a routine that fits</b></figcaption></figure>
            <figure class="member-tool-shot"><div class="member-tool-image"><img src="/static/screenshots/member-profile.png" alt="Member profile, gym membership, and selected routine" data-i18n-aria="members.altProfile" loading="lazy" decoding="async" /></div><figcaption><span data-i18n="members.tagProfile">06 / YOUR PROFILE</span><b data-i18n="members.captionProfile">Your gym, in your pocket</b></figcaption></figure>
          </div>
        </section>

        <section class="gym-map" aria-labelledby="map-title">
          <div class="map-grid-bg" aria-hidden="true"></div>
          <div class="map-content"><p class="section-kicker" data-i18n="live.kicker">MEMBER BENEFIT · GYM NOW</p><h2 id="map-title"><span class="heading-first-line" data-i18n="live.titleOne">Less waiting.</span><br /><span data-i18n="live.titleTwo">More time to train.</span></h2><p><span class="sentence" data-i18n="live.copyOne">Check gym traffic and wait times by muscle group.</span><span class="sentence" data-i18n="live.copyTwo">When a station is busy, find an alternative and your next stop.</span></p><div class="map-points"><div><b>01</b><span data-i18n="live.pointOne">Live gym traffic</span></div><div><b>02</b><span data-i18n="live.pointTwo">Equipment wait times</span></div><div><b>03</b><span data-i18n="live.pointThree">Smart alternatives</span></div></div></div>
          <div class="member-live-screens" aria-label="Real-time gym status and workout navigation in the app" data-i18n-aria="live.screensAria">
            <figure class="live-screen-main"><img src="/static/screenshots/member-gym-now.png" alt="Live gym traffic by muscle group and equipment status" data-i18n-aria="live.altTraffic" loading="lazy" decoding="async" /><figcaption data-i18n="live.captionTraffic">GYM NOW · LIVE EQUIPMENT STATUS</figcaption></figure>
            <div class="live-screen-stack"><figure><img src="/static/screenshots/member-gym-zones.png" alt="Gym zones with equipment usage and wait counts" data-i18n-aria="live.altZones" loading="lazy" decoding="async" /><figcaption data-i18n="live.captionZones">Traffic by workout zone</figcaption></figure><figure><img src="/static/screenshots/member-equipment-status.png" alt="Equipment status and wait times at your gym" data-i18n-aria="live.altEquipmentStatus" loading="lazy" decoding="async" /><figcaption data-i18n="live.captionEquipmentStatus">Equipment availability & wait times</figcaption></figure></div>
          </div>
          <span class="map-side-note" data-i18n="live.sideLabel">LESS WAITING · MORE LIFTING</span>
        </section>

        <section class="how section-wrap" aria-labelledby="how-title">
          <div class="section-heading"><div><p class="section-kicker" data-i18n="steps.kicker">SIMPLE FOR MEMBERS</p><h2 id="how-title"><span class="heading-first-line" data-i18n="steps.titleOne">Easy to get started.</span><br /><span data-i18n="steps.titleTwo">Made for every workout.</span></h2></div><p class="section-note"><span class="sentence" data-i18n="steps.noteOne">No complicated setup or extra subscription fees.</span><span class="sentence" data-i18n="steps.noteTwo">Connect your gym and you're ready to go.</span></p></div>
          <div class="steps"><article><span>01</span><div class="step-icon">＋</div><h3 data-i18n="steps.stepOneTitle">Find your gym</h3><p><span class="sentence" data-i18n="steps.stepOneCopy">Search for a gym powered by KEEP SWEATING.</span></p></article><article><span>02</span><div class="step-icon">↗</div><h3 data-i18n="steps.stepTwoTitle">Verify membership</h3><p><span class="sentence" data-i18n="steps.stepTwoCopy">Confirm your membership to connect your account.</span></p></article><article><span>03</span><div class="step-icon">✳</div><h3 data-i18n="steps.stepThreeTitle">Start training</h3><p><span class="sentence" data-i18n="steps.stepThreeCopy">Unlock premium tools at no extra cost and train your way.</span></p></article></div>
        </section>

        <section id="gym" class="gym-section" aria-labelledby="gym-title">
          <div class="gym-owner-intro"><p class="section-kicker" data-i18n="owners.kicker">FOR GYM OWNERS · THE OPERATIONS TOOLKIT</p><h2 id="gym-title"><span class="heading-first-line" data-i18n="owners.titleOne">Run your gym</span><br /><span data-i18n="owners.titleTwo">with real insight.</span></h2><p><span class="sentence" data-i18n="owners.copyOne">Manage members, memberships, revenue, and equipment in one place.</span><span class="sentence" data-i18n="owners.copyTwo">Make smarter decisions with real member activity—not guesswork.</span></p><a class="button button-accent" href="#contact"><span data-i18n="owners.button">Talk to our team</span> <span aria-hidden="true">↗</span></a></div>
          <div class="gym-owner-gallery" aria-label="GYM management dashboard screenshots" data-i18n-aria="owners.galleryAria">
            <figure class="owner-shot owner-shot-dashboard"><img src="/static/screenshots/gym-operations-console.png" alt="Live operations dashboard for occupancy, equipment activity, and retention" data-i18n-aria="owners.altDashboard" loading="lazy" decoding="async" /><figcaption><span data-i18n="owners.tagOperations">01 / OPERATIONS</span><b data-i18n="owners.captionOperations">A live view of your gym</b></figcaption></figure>
            <figure class="owner-shot"><img src="/static/screenshots/gym-members.png" alt="Member status, attendance, renewals, and payment management" data-i18n-aria="owners.altMembers" loading="lazy" decoding="async" /><figcaption><span data-i18n="owners.tagMembers">02 / MEMBERS</span><b data-i18n="owners.captionMembers">Member & attendance management</b></figcaption></figure>
            <figure class="owner-shot"><img src="/static/screenshots/gym-plans-revenue.png" alt="Membership products, sales, and payment status" data-i18n-aria="owners.altSales" loading="lazy" decoding="async" /><figcaption><span data-i18n="owners.tagSales">03 / MEMBERSHIPS</span><b data-i18n="owners.captionSales">Memberships & revenue</b></figcaption></figure>
            <figure class="owner-shot"><img src="/static/screenshots/gym-churn-prevention.png" alt="Member churn risk and retention alerts" data-i18n-aria="owners.altRetention" loading="lazy" decoding="async" /><figcaption><span data-i18n="owners.tagRetention">04 / RETENTION</span><b data-i18n="owners.captionRetention">Spot churn risk early</b></figcaption></figure>
            <figure class="owner-shot owner-shot-equipment"><img src="/static/screenshots/gym-equipment-console.png" alt="Equipment usage, wait times, and workout guide management" data-i18n-aria="owners.altEquipment" loading="lazy" decoding="async" /><figcaption><span data-i18n="owners.tagEquipment">05 / EQUIPMENT INSIGHTS</span><b data-i18n="owners.captionEquipment">Equipment usage data</b></figcaption></figure>
          </div>
          <section class="gym-pricing" aria-label="Pricing, free first month, and annual savings" data-i18n-aria="owners.pricingAria">
            <div class="gym-pricing-heading"><p class="section-kicker" data-i18n="owners.pricingKicker">PRICING · BUILT AROUND YOUR GYM</p><h3 data-i18n="owners.pricingTitle">A better fit. A free start.</h3></div>
            <div class="pricing-grid">
              <article class="pricing-card pricing-card-featured"><span class="pricing-index" data-i18n="owners.tagStart">01 / FREE FIRST MONTH</span><h4 data-i18n="owners.firstMonthTitle">Your first month is free.</h4><p><span class="sentence" data-i18n="owners.firstMonthCopy">Every monthly or annual plan starts with a free first month from your service start date.</span><span class="sentence" data-i18n="owners.firstMonthCopyTwo">We use that time to tailor the setup to your gym and fix any mismatches.</span></p></article>
              <article class="pricing-card"><span class="pricing-index" data-i18n="owners.tagCustom">02 / CUSTOM PRICING</span><h4 data-i18n="owners.customPriceTitle">Pricing tailored to your gym.</h4><p><span class="sentence" data-i18n="owners.customPriceCopy">Every gym is different.</span><span class="sentence" data-i18n="owners.customPriceCopyTwo">We set your exact price in consultation, based on member count, equipment inventory, and your needs.</span></p></article>
              <article class="pricing-card"><span class="pricing-index" data-i18n="owners.tagAnnual">03 / ANNUAL PLAN</span><h4 data-i18n="owners.annualTitle">Save 10% with an annual plan.</h4><p><span class="sentence" data-i18n="owners.annualCopy">The annual subscription is 10% less than the total of 12 monthly payments.</span><span class="sentence" data-i18n="owners.annualCopyTwo">Your first month is still free.</span></p></article>
            </div>
          </section>
          <div class="gym-benefits"><div><span>01</span><b data-i18n="owners.benefitOneTitle">See operations at a glance</b><small data-i18n="owners.benefitOneCopy">Visits · attendance · activity</small></div><div><span>02</span><b data-i18n="owners.benefitTwoTitle">Listen through data</b><small data-i18n="owners.benefitTwoCopy">Equipment usage · member feedback</small></div><div><span>03</span><b data-i18n="owners.benefitThreeTitle">Invest with confidence</b><small data-i18n="owners.benefitThreeCopy">Build what members value</small></div></div>
          <div class="gym-bottom-note" data-i18n="owners.bottomNote">BETTER GYM · BETTER COMMUNITY</div>
        </section>

        <section id="faq" class="faq-section section-wrap" aria-labelledby="faq-title">
          <div class="faq-heading"><p class="section-kicker" data-i18n="faq.kicker">GOOD TO KNOW</p><h2 id="faq-title"><span class="heading-first-line" data-i18n="faq.titleOne">Questions?</span><br /><span data-i18n="faq.titleTwo">We've got answers.</span></h2><p><span class="sentence" data-i18n="faq.intro">We're happy to answer any other questions.</span></p><a class="text-link" href="mailto:onederful@keepsweating.fit"><span data-i18n="faq.contact">Get in touch</span> <span aria-hidden="true">↗</span></a></div>
          <div class="faq-list"><details><summary><span data-i18n="faq.qOne">Is KEEP SWEATING really free?</span><span></span></summary><p><span class="sentence" data-i18n="faq.aOneOne">Members of partner gyms can use the core app features at no extra subscription cost.</span><span class="sentence" data-i18n="faq.aOneTwo">That includes workout logs, routines, and AI feedback.</span></p></details><details><summary><span data-i18n="faq.qTwo">Which gyms can use the app?</span><span></span></summary><p><span class="sentence" data-i18n="faq.aTwoOne">The app is available to members of KEEP SWEATING partner gyms.</span><span class="sentence" data-i18n="faq.aTwoTwo">Search in the app or ask your gym if they have joined.</span></p></details><details><summary><span data-i18n="faq.qThree">How can my gym become a partner?</span><span></span></summary><p><span class="sentence" data-i18n="faq.aThreeOne">We tailor a subscription plan to your gym's size, equipment, and needs.</span><span class="sentence" data-i18n="faq.aThreeTwo">Use the contact button below to start a conversation.</span></p></details><details><summary><span data-i18n="faq.qFour">Can members learn to use our equipment?</span><span></span></summary><p><span class="sentence" data-i18n="faq.aFourOne">Partner gyms can provide workout guides tailored to their equipment.</span><span class="sentence" data-i18n="faq.aFourTwo">That helps members make better use of the space they train in.</span></p></details></div>
        </section>

        <section id="contact" class="final-cta" aria-labelledby="cta-title"><div class="cta-noise" aria-hidden="true"></div><p class="section-kicker" data-i18n="cta.kicker">LET'S KEEP SWEATING</p><h2 id="cta-title"><span class="heading-first-line" data-i18n="cta.titleOne">Your next level</span><br /><span data-i18n="cta.titleTwo">starts together.</span></h2><p><span class="sentence" data-i18n="cta.copyOne">A better training experience for every member.</span><span class="sentence" data-i18n="cta.copyTwo">Sustainable growth for every gym.</span></p><a class="button button-dark" href="mailto:onederful@keepsweating.fit?subject=KEEP%20SWEATING%20Partnership%20Inquiry"><span data-i18n="cta.button">Bring KEEP SWEATING to your gym</span> <span aria-hidden="true">↗</span></a><p class="company-email"><span data-i18n="contact.emailLabel">Official company email</span><a href="mailto:onederful@keepsweating.fit">onederful@keepsweating.fit</a></p><div class="cta-orbit orbit-a"></div><div class="cta-orbit orbit-b"></div></section>
      </main>

      <footer class="site-footer"><a class="brand footer-brand" href="#top" aria-label="KEEP SWEATING home" data-i18n-aria="brand.home"><img class="brand-logo" src="/static/keep-sweating-logo.png?v=20261215-1" alt="" aria-hidden="true" /><span class="brand-name">KEEP<span>SWEATING</span></span></a><p data-i18n="footer.tagline">Make every gym a better place to train.</p><nav class="footer-bottom" aria-label="Legal and contact information"><span class="footer-legal-line">© 2026 KEEP SWEATING. All rights reserved. <span class="footer-separator" aria-hidden="true">|</span> <a href="/privacy">Privacy Policy</a> <span class="footer-separator" aria-hidden="true">|</span> <a href="/terms">Terms of Service</a> <span class="footer-separator" aria-hidden="true">|</span> contact <a href="mailto:onederful@keepsweating.fit">onederful@keepsweating.fit</a></span></nav></footer>
      <script src="/static/app.js?v=20261221-2" defer></script>
    </>
  )
})

export default app
