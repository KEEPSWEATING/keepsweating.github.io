const languageIndexes = { en: 0, zh: 1, es: 2, pt: 3, de: 4, fr: 5, ko: 6, ja: 7 }
const languageTags = { en: 'en', zh: 'zh-CN', es: 'es', pt: 'pt-BR', de: 'de', fr: 'fr', ko: 'ko', ja: 'ja' }

// Each entry is ordered: English, Chinese, Spanish, Portuguese, German, French, Korean, Japanese.
const copy = {
  'meta.title': ['KEEP SWEATING — Train smarter. Move better.', 'KEEP SWEATING — 更聪明地训练，更畅快地运动。', 'KEEP SWEATING — Entrena mejor. Muévete mejor.', 'KEEP SWEATING — Treine melhor. Movimente-se melhor.', 'KEEP SWEATING — Trainiere smarter. Beweg dich besser.', 'KEEP SWEATING — Entraînez-vous mieux. Bougez mieux.', 'KEEP SWEATING — 더 똑똑하게, 더 나답게.', 'KEEP SWEATING — 賢く鍛えて、もっと動こう。'],
  'meta.description': ['Training logs, personal routines, AI coaching, and live gym insights. KEEP SWEATING is the fitness app built around your gym.', '训练记录、专属计划、AI 指导和实时健身房动态。KEEP SWEATING 是一款围绕你的健身房打造的健身应用。', 'Registros, rutinas, asesoría con IA e información del gimnasio en tiempo real. KEEP SWEATING es la app de fitness hecha para tu gimnasio.', 'Registros, rotinas, orientação por IA e informações em tempo real da academia. KEEP SWEATING é o app fitness feito para a sua academia.', 'Trainingsprotokolle, persönliche Routinen, KI-Coaching und Live-Einblicke ins Studio. KEEP SWEATING ist die Fitness-App für dein Gym.', 'Suivi des entraînements, routines, coaching IA et infos en temps réel sur votre salle. KEEP SWEATING est l’application fitness conçue pour votre salle.', '운동 기록, 맞춤 루틴, AI 코칭, 실시간 GYM 정보까지. KEEP SWEATING은 내 GYM에 맞춘 피트니스 앱입니다.', 'トレーニング記録、ルーティン、AIコーチング、ジムのリアルタイム情報。KEEP SWEATINGは、あなたのジムに合わせたフィットネスアプリです。'],
  'brand.home': ['KEEP SWEATING home', 'KEEP SWEATING 首页', 'Inicio de KEEP SWEATING', 'Início do KEEP SWEATING', 'KEEP SWEATING Startseite', 'Accueil KEEP SWEATING', 'KEEP SWEATING 홈', 'KEEP SWEATING ホーム'],
  'nav.menuOpen': ['Open menu', '打开菜单', 'Abrir menú', 'Abrir menu', 'Menü öffnen', 'Ouvrir le menu', '메뉴 열기', 'メニューを開く'],
  'nav.menuClose': ['Close menu', '关闭菜单', 'Cerrar menú', 'Fechar menu', 'Menü schließen', 'Fermer le menu', '메뉴 닫기', 'メニューを閉じる'],
  'nav.aria': ['Main navigation', '主导航', 'Navegación principal', 'Navegação principal', 'Hauptnavigation', 'Navigation principale', '주요 메뉴', 'メインナビゲーション'],
  'nav.language': ['Language', '语言', 'Idioma', 'Idioma', 'Sprache', 'Langue', '언어', '言語'],
  'nav.members': ['For Members', '会员服务', 'Para miembros', 'Para membros', 'Für Mitglieder', 'Pour les membres', '회원용', '会員向け'],
  'nav.owners': ['For Gyms', '健身房合作', 'Para gimnasios', 'Para academias', 'Für Studios', 'Pour les salles', '운영자용', 'ジム運営者向け'],
  'nav.faq': ['FAQ', '常见问题', 'Preguntas frecuentes', 'Perguntas frequentes', 'FAQ', 'FAQ', '자주 묻는 질문', 'よくある質問'],
  'nav.contact': ['Partner with us', '合作咨询', 'Asóciate con nosotros', 'Seja nosso parceiro', 'Partner werden', 'Devenir partenaire', '도입 문의', '導入について'],
  'hero.imageAlt': ['Athlete training in a gym', '在健身房训练的运动者', 'Atleta entrenando en un gimnasio', 'Atleta treinando em uma academia', 'Sportlerin beim Training im Fitnessstudio', 'Une athlète s’entraîne en salle', '운동에 몰입하는 피트니스 회원', 'ジムでトレーニングするアスリート'],
  'hero.eyebrow': ['YOUR GYM · YOUR NEXT LEVEL', '你的健身房 · 你的全新突破', 'TU GIMNASIO · TU PRÓXIMO NIVEL', 'SUA ACADEMIA · SEU PRÓXIMO NÍVEL', 'DEIN GYM · DEIN NÄCHSTES LEVEL', 'VOTRE SALLE · VOTRE PROCHAIN NIVEAU', '내 GYM · 나의 다음 단계', 'あなたのジム · 次のレベルへ'],
  'hero.titleOne': ['Train smarter.', '更聪明地训练。', 'Entrena con inteligencia.', 'Treine com inteligência.', 'Trainiere smarter.', 'Entraînez-vous plus intelligemment.', '더 똑똑하게 운동하고', '賢く鍛えて。'],
  'hero.titleTwo': ['Move stronger.', '练出更强的自己。', 'Hazte más fuerte.', 'Fique mais forte.', 'Werde stärker.', 'Gagnez en force.', '더 강하게 움직이세요.', 'もっと力強く動こう。'],
  'hero.copyOne': ['Training logs, routines, and live gym insights—all in one place.', '训练记录、计划和健身房实时动态，尽在一处。', 'Registros, rutinas e información en tiempo real, todo en un solo lugar.', 'Registros, rotinas e informações em tempo real, tudo em um só lugar.', 'Trainingsprotokolle, Routinen und Studio-Infos in Echtzeit – an einem Ort.', 'Suivi, routines et infos en temps réel, réunis au même endroit.', '운동 기록부터 루틴과 혼잡도까지, 한곳에서 관리할 수 있어요.', '記録もルーティンも混雑状況も、すべてひとつの場所で。'],
  'hero.copyTwo': ['A fitness app built around your gym.', '一款围绕你的健身房打造的健身应用。', 'Una app de fitness pensada para tu gimnasio.', 'Um app fitness feito para a sua academia.', 'Die Fitness-App, die zu deinem Gym passt.', 'L’application fitness pensée pour votre salle.', '당신의 GYM에 딱 맞는 피트니스 앱입니다.', 'あなたのジムに合わせたフィットネスアプリ。'],
  'hero.memberButton': ['Explore the member experience', '了解会员体验', 'Descubre la experiencia para miembros', 'Conheça a experiência dos membros', 'Entdecke das Mitglieder-Erlebnis', 'Découvrez l’expérience membre', '회원 혜택 알아보기', '会員向け機能を見る'],
  'hero.gymButton': ['Bring it to your gym', '为你的健身房引入服务', 'Llévalo a tu gimnasio', 'Leve para sua academia', 'Hol es in dein Gym', 'Proposez-le à votre salle', '우리 GYM에 도입하기', 'あなたのジムに導入する'],
  'hero.sideLabel': ['TRAIN SMARTER / SWEAT HARDER', '科学训练 / 尽情挥汗', 'ENTRENA MEJOR / SÚDALO TODO', 'TREINE MELHOR / SUPERE-SE', 'SMARTER TRAINIEREN / MEHR POWER', 'MIEUX S’ENTRAÎNER / SE DÉPASSER', 'TRAIN SMARTER / SWEAT HARDER', '賢く鍛えて、思いきり汗を。'],
  'hero.cardTitle': ["TODAY'S WORKOUT", '今日训练', 'ENTRENAMIENTO DE HOY', 'TREINO DE HOJE', 'HEUTIGES TRAINING', 'SÉANCE DU JOUR', '오늘의 운동', '今日のトレーニング'],
  'hero.live': ['LIVE', '进行中', 'EN CURSO', 'AO VIVO', 'LIVE', 'EN COURS', '진행 중', '進行中'],
  'hero.cardWorkout': ['Lower body · Strength', '下肢 · 力量训练', 'Tren inferior · Fuerza', 'Membros inferiores · Força', 'Unterkörper · Kraft', 'Bas du corps · Force', '하체 · 근력', '下半身 · 筋力'],
  'hero.exerciseCount': ['4 exercises', '4 个动作', '4 ejercicios', '4 exercícios', '4 Übungen', '4 exercices', '4개 운동', '4種目'],
  'hero.duration': ['About 48 min', '约 48 分钟', 'Unos 48 min', 'Cerca de 48 min', 'Etwa 48 Minuten', 'Environ 48 min', '약 48분', '約48分'],
  'hero.scroll': ['SCROLL TO EXPLORE', '向下滚动探索', 'DESLIZA PARA EXPLORAR', 'ROLE PARA EXPLORAR', 'SCROLLEN ZUM ENTDECKEN', 'FAITES DÉFILER POUR EXPLORER', '아래로 스크롤해 더 살펴보세요', 'スクロールして詳しく見る'],
  'intro.aria': ['About the service', '关于服务', 'Sobre el servicio', 'Sobre o serviço', 'Über den Service', 'À propos du service', '서비스 소개', 'サービスについて'],
  'intro.kicker': ['BUILT AROUND YOUR GYM', '围绕你的健身房打造', 'HECHO PARA TU GIMNASIO', 'FEITO PARA A SUA ACADEMIA', 'FÜR DEIN GYM ENTWICKELT', 'CONÇU POUR VOTRE SALLE', 'BUILT AROUND YOUR GYM', 'あなたのジムに合わせて'],
  'intro.titleOne': ['Not a one-size-fits-all app.', '不做千篇一律的健身应用。', 'No es una app igual para todos.', 'Não é um app igual para todo mundo.', 'Keine Fitness-App von der Stange.', 'Pas une app standardisée.', '어디서나 똑같은 앱 말고,', 'どこでも同じアプリではなく。'],
  'intro.titleTwo': ['Built for the gym you call yours.', '专为你常去的健身房打造。', 'Hecha para el gimnasio al que vas.', 'Feito para a academia que você frequenta.', 'Für das Gym, in dem du trainierst.', 'Conçue pour la salle où vous vous entraînez.', '내가 다니는 GYM에 맞게.', 'あなたが通うジムに合わせて。'],
  'intro.copyOne': ['An app that understands your gym, its equipment, and your goals.', '了解你的健身房、器械和训练目标的应用。', 'Una app que entiende tu gimnasio, sus equipos y tus objetivos.', 'Um app que entende sua academia, seus equipamentos e seus objetivos.', 'Eine App, die dein Gym, seine Geräte und deine Ziele kennt.', 'Une app qui comprend votre salle, ses équipements et vos objectifs.', '다니는 GYM의 기구와 공간, 내 운동 목표까지 이해하는 앱입니다.', '通っているジムの設備や空間、あなたの目標を理解するアプリです。'],
  'intro.copyTwo': ['Members enjoy a premium training experience at no extra cost.', '会员无需额外付费，即可享受进阶训练体验。', 'Los miembros disfrutan de una experiencia premium sin costo adicional.', 'Os membros aproveitam uma experiência premium sem custo extra.', 'Mitglieder erhalten ein Premium-Trainingserlebnis ohne Aufpreis.', 'Les membres profitent d’une expérience premium sans frais supplémentaires.', '프리미엄 운동 경험을 회원이라면 누구나 무료로 누릴 수 있어요.', '会員なら誰でも、追加料金なしで充実したトレーニングを楽しめます。'],
  'members.kicker': ['FOR GYM MEMBERS · THE MEMBER EXPERIENCE', '为健身房会员打造', 'PARA MIEMBROS · TU EXPERIENCIA', 'PARA MEMBROS · SUA EXPERIÊNCIA', 'FÜR MITGLIEDER · DEIN ERLEBNIS', 'POUR LES MEMBRES · VOTRE EXPÉRIENCE', 'FOR GYM MEMBERS · 회원용 서비스', 'ジム会員向けサービス'],
  'members.titleOne': ['Make every session count.', '让每次训练都更有效。', 'Aprovecha cada entrenamiento.', 'Faça cada treino valer.', 'Mach jedes Training effektiv.', 'Chaque séance compte.', '기록은 더 쉽게,', 'すべてのセッションを成果につなげよう。'],
  'members.titleTwo': ['Train your way.', '练出自己的节奏。', 'Entrena a tu manera.', 'Treine do seu jeito.', 'Trainiere auf deine Art.', 'Entraînez-vous à votre façon.', '운동은 더 나답게.', '自分らしいトレーニングを。'],
  'members.noteOne': ['A better way to stay consistent with your training.', '让训练更容易坚持。', 'Una forma más fácil de mantener la constancia.', 'Um jeito melhor de manter a consistência.', 'So bleibst du leichter am Ball.', 'Une nouvelle façon de rester régulier.', '운동을 이어가는 회원을 위한 앱입니다.', 'トレーニングを続けるための新しい方法です。'],
  'members.noteTwo': ['Track progress, follow routines, and learn your equipment.', '记录进步、跟进计划，了解器械使用方法。', 'Registra tu progreso, sigue rutinas y aprende a usar los equipos.', 'Acompanhe seu progresso, siga rotinas e aprenda a usar os equipamentos.', 'Verfolge Fortschritte, Routinen und Geräte-Anleitungen.', 'Suivez vos progrès, vos routines et les guides d’équipement.', '기록과 루틴, 기구 가이드를 한곳에서 확인하세요.', '記録やルーティン、マシンの使い方をまとめて確認できます。'],
  'members.tagWorkout': ["01 / TODAY'S WORKOUT", '01 / 今日训练', '01 / ENTRENO DE HOY', '01 / TREINO DE HOJE', '01 / HEUTIGES TRAINING', '01 / SÉANCE DU JOUR', '01 / TODAY’S WORKOUT', '01 / 今日のトレーニング'],
  'members.altWorkout': ['Your workout plan and exercise sets for today', '今日的训练计划和动作组数', 'Tu plan de entrenamiento y series de hoy', 'Seu plano de treino e séries de hoje', 'Dein heutiger Trainingsplan und deine Sätze', 'Votre programme et vos séries du jour', '오늘의 운동 루틴과 세트 구성', '今日のワークアウトプランとセット数'],
  'members.workoutTitleOne': ["Know today's plan", '清楚了解今日计划', 'Ten claro tu plan de hoy', 'Saiba o plano de hoje', 'Dein Plan für heute', 'Votre séance du jour', '오늘 할 운동이', '今日のメニューを'],
  'members.workoutTitleTwo': ['before your first rep.', '从第一组开始。', 'antes de tu primera repetición.', 'antes da primeira repetição.', 'vor dem ersten Satz.', 'avant votre première répétition.', '한눈에 보여요', '最初の1レップ前に確認。'],
  'members.workoutCopy': ['See your routine and exercise order, then start your first set with confidence.', '查看训练计划和动作顺序，安心开始第一组训练。', 'Consulta tu rutina y el orden de los ejercicios, y empieza con confianza.', 'Veja sua rotina e a ordem dos exercícios e comece com confiança.', 'Sieh deine Routine und Reihenfolge und starte sicher in den ersten Satz.', 'Consultez votre routine et l’ordre des exercices avant de commencer.', '내 루틴과 운동 순서를 확인하고, 망설임 없이 첫 세트를 시작하세요.', 'ルーティンと種目の順番を確認して、自信を持って始めましょう。'],
  'members.tagDiary': ['02 / TRAINING DIARY', '02 / 训练日志', '02 / DIARIO DE ENTRENAMIENTO', '02 / DIÁRIO DE TREINO', '02 / TRAININGSTAGEBUCH', '02 / JOURNAL D’ENTRAÎNEMENT', '02 / TRAINING DIARY', '02 / トレーニング記録'],
  'members.altDiary': ['Workout diary with weekly volume and exercise progress', '显示每周训练量和动作进展的训练日志', 'Diario con volumen semanal y progreso por ejercicio', 'Diário com volume semanal e evolução dos exercícios', 'Trainingstagebuch mit Wochenvolumen und Übungsfortschritt', 'Journal avec volume hebdomadaire et progression des exercices', '주간 운동량과 종목별 기록을 확인하는 운동 다이어리', '週間ボリュームと種目別の進捗がわかるトレーニング記録'],
  'members.diaryTitleOne': ['Turn every log', '让每条记录', 'Convierte cada registro', 'Transforme cada registro', 'Mach aus jedem Eintrag', 'Faites de chaque suivi', '쌓이는 기록이', '記録を'],
  'members.diaryTitleTwo': ['into visible progress.', '都成为进步的见证。', 'en progreso visible.', 'em progresso visível.', 'sichtbaren Fortschritt.', 'un progrès visible.', '성장의 기준이 되도록', '成長の見える化に。'],
  'members.diaryCopy': ['Record weights and sets, and follow your progressive overload over time.', '记录重量和组数，持续追踪渐进超负荷。', 'Registra pesos y series y sigue tu sobrecarga progresiva.', 'Registre pesos e séries e acompanhe sua sobrecarga progressiva.', 'Protokolliere Gewicht und Sätze und verfolge deine Steigerungen.', 'Notez poids et séries et suivez votre progression.', '운동별 무게와 세트를 기록하고, 점진적 과부하를 꾸준히 확인하세요.', '重量とセットを記録して、漸進的な成長を確認しましょう。'],
  'members.tagGuide': ['03 / GYM-SPECIFIC GUIDE', '03 / 健身房专属指南', '03 / GUÍA DE TU GIMNASIO', '03 / GUIA DA ACADEMIA', '03 / GYM-GUIDE', '03 / GUIDE DE VOTRE SALLE', '03 / GYM-SPECIFIC GUIDE', '03 / ジム専用ガイド'],
  'members.altGuide': ['Gym-specific machine usage guides for the equipment you use', '适配你所在健身房器械的使用指南', 'Guías de uso adaptadas a los equipos de tu gimnasio', 'Guias de uso adaptados aos equipamentos da sua academia', 'Geräteanleitungen passend zu deinem Gym', 'Guides d’utilisation adaptés aux équipements de votre salle', '우리 GYM의 실제 기구 사용법 안내', 'ジムの設備に合わせたマシンの使い方ガイド'],
  'members.guideTitleOne': ['Guidance for the', '熟悉你常用的', 'Guías para los', 'Orientações para os', 'Anleitungen für dein', 'Des guides pour les', '내 GYM 기구에 맞춘', '使い慣れたマシンの'],
  'members.guideTitleTwo': ['equipment you use.', '健身房器械。', 'equipos que usas.', 'equipamentos que você usa.', 'Trainingsequipment.', 'équipements utilisés.', '운동 가이드', '使い方を案内。'],
  'members.guideCopy': ['Learn how to use the machines and equipment in your own gym.', '学习如何使用你所在健身房的器械。', 'Aprende a usar las máquinas y equipos de tu gimnasio.', 'Aprenda a usar as máquinas e equipamentos da sua academia.', 'Lerne die Geräte in deinem Gym richtig zu nutzen.', 'Apprenez à utiliser les machines de votre salle.', '우리 센터에 있는 기구의 사용법과 이용 현황을 바로 확인하세요.', '通っているジムのマシンの使い方や状況をすぐに確認できます。'],
  'members.moreScreensAria': ['More member app screens', '更多会员应用界面', 'Más pantallas de la app para miembros', 'Mais telas do app para membros', 'Weitere App-Ansichten für Mitglieder', 'Autres écrans de l’app membre', '회원용 앱 주요 화면 더 보기', '会員向けアプリのその他の画面'],
  'members.altCoaching': ['Coaching with personal routines and a gym-matched workout plan', '个性化训练计划与健身房器械适配指导', 'Coaching con rutinas personales adaptadas al gimnasio', 'Orientação com rotinas pessoais adaptadas à academia', 'Coaching mit persönlichen, auf dein Gym abgestimmten Routinen', 'Coaching avec des routines adaptées à votre salle', '개인 루틴과 GYM 기구에 맞춘 코칭 화면', 'ジムの設備に合わせた個人ルーティンとコーチング'],
  'members.altLibrary': ['Workout routine library with training split options', '包含多种训练分化方案的训练计划库', 'Biblioteca de rutinas con distintas divisiones de entrenamiento', 'Biblioteca de rotinas com diferentes divisões de treino', 'Trainingsbibliothek mit verschiedenen Split-Optionen', 'Bibliothèque de routines avec plusieurs répartitions d’entraînement', '다양한 분할 운동 루틴을 고르는 라이브러리', '分割法を選べるトレーニングルーティンライブラリ'],
  'members.altProfile': ['Member profile with gym membership and selected workout routine', '显示健身房会籍和当前训练计划的会员资料', 'Perfil con membresía del gimnasio y rutina seleccionada', 'Perfil com matrícula na academia e rotina escolhida', 'Mitgliederprofil mit Gym-Mitgliedschaft und ausgewählter Routine', 'Profil membre avec adhésion à la salle et routine choisie', 'GYM 회원 정보와 선택한 운동 루틴을 확인하는 프로필', 'ジム会員情報と選択中のルーティンを確認するプロフィール'],
  'members.tagCoaching': ['04 / COACHING', '04 / 训练指导', '04 / COACHING', '04 / ORIENTAÇÃO', '04 / COACHING', '04 / COACHING', '04 / COACHING', '04 / コーチング'],
  'members.captionCoaching': ['Personal coaching & routines', '个性化指导与训练计划', 'Coaching y rutinas personales', 'Orientação e rotinas pessoais', 'Persönliches Coaching & Routinen', 'Coaching et routines personnalisées', '맞춤 코칭과 개인 루틴', 'パーソナルコーチングとルーティン'],
  'members.tagLibrary': ['05 / ROUTINE LIBRARY', '05 / 训练计划库', '05 / BIBLIOTECA DE RUTINAS', '05 / BIBLIOTECA DE ROTINAS', '05 / ROUTINENBIBLIOTHEK', '05 / BIBLIOTHÈQUE DE ROUTINES', '05 / ROUTINE LIBRARY', '05 / ルーティンライブラリ'],
  'members.captionLibrary': ['Find a routine that fits', '找到适合自己的计划', 'Encuentra una rutina para ti', 'Encontre uma rotina ideal', 'Finde die passende Routine', 'Trouvez la routine qui vous convient', '나에게 맞는 루틴 찾기', '自分に合うルーティンを見つける'],
  'members.tagProfile': ['06 / YOUR PROFILE', '06 / 个人资料', '06 / TU PERFIL', '06 / SEU PERFIL', '06 / DEIN PROFIL', '06 / VOTRE PROFIL', '06 / YOUR PROFILE', '06 / あなたのプロフィール'],
  'members.captionProfile': ['Your gym, in your pocket', '随身掌握你的健身房', 'Tu gimnasio, en tu bolsillo', 'Sua academia no bolso', 'Dein Gym immer dabei', 'Votre salle dans votre poche', '내 GYM 정보를 한눈에', 'ジムの情報をいつでも手元に'],
  'live.kicker': ['MEMBER BENEFIT · GYM NOW', '会员专属 · GYM NOW', 'VENTAJA PARA MIEMBROS · GYM NOW', 'BENEFÍCIO DO MEMBRO · GYM NOW', 'MITGLIEDERVORTEIL · GYM NOW', 'AVANTAGE MEMBRE · GYM NOW', 'MEMBER BENEFIT · GYM NOW', '会員向け · GYM NOW'],
  'live.titleOne': ['Less waiting.', '少等待。', 'Menos espera.', 'Menos espera.', 'Weniger warten.', 'Moins d’attente.', '기다림은 줄이고,', '待ち時間を減らし。'],
  'live.titleTwo': ['More time to train.', '多训练。', 'Más tiempo para entrenar.', 'Mais tempo para treinar.', 'Mehr Zeit fürs Training.', 'Plus de temps pour s’entraîner.', '운동의 흐름은 이어가고.', 'トレーニングの流れをつなぐ。'],
  'live.copyOne': ['Check gym traffic and wait times by muscle group.', '按训练部位查看健身房拥挤程度和等待时间。', 'Consulta la ocupación y espera por grupo muscular.', 'Confira a lotação e a espera por grupo muscular.', 'Sieh Auslastung und Wartezeiten je Muskelgruppe.', 'Consultez l’affluence et l’attente par groupe musculaire.', '센터 혼잡도와 부위별 대기 현황을 한눈에 확인하세요.', 'ジムの混雑状況や部位別の待ち時間を確認できます。'],
  'live.copyTwo': ['When a station is busy, find an alternative and your next stop.', '器械繁忙时，查找替代动作和下一站位置。', 'Si un equipo está ocupado, encuentra una alternativa y tu siguiente parada.', 'Se um equipamento estiver ocupado, encontre uma alternativa e seu próximo destino.', 'Ist ein Gerät belegt, findest du Alternativen und den nächsten Weg.', 'Si un appareil est pris, trouvez une alternative et votre prochaine étape.', '기구가 붐비면 대체 운동과 다음 이동 경로를 안내해요.', '混雑しているマシンの代替種目や次の移動先もわかります。'],
  'live.pointOne': ['Live gym traffic', '实时健身房拥挤度', 'Ocupación en tiempo real', 'Lotação em tempo real', 'Live-Auslastung', 'Affluence en direct', '센터 혼잡도', 'ジムの混雑状況'],
  'live.pointTwo': ['Equipment wait times', '器械等待时间', 'Espera por equipo', 'Espera por equipamento', 'Geräte-Wartezeiten', 'Attente par équipement', '기구별 대기', 'マシン別の待ち時間'],
  'live.pointThree': ['Smart alternatives', '智能替代方案', 'Alternativas inteligentes', 'Alternativas inteligentes', 'Smarte Alternativen', 'Alternatives intelligentes', '대체 운동', '代替メニュー'],
  'live.screensAria': ['Real-time gym status and workout navigation in the app', '应用中的实时健身房状态和训练路线', 'Estado del gimnasio y ruta de entrenamiento en tiempo real', 'Status da academia e rota do treino em tempo real', 'Echtzeit-Status und Trainingsweg im Gym', 'État de la salle et parcours en temps réel', '실제 앱의 GYM 혼잡도와 운동 동선 화면', 'アプリで見るジムの混雑状況とトレーニングルート'],
  'live.altTraffic': ['Live gym traffic by muscle group and equipment status', '按训练部位查看实时拥挤度和器械状态', 'Ocupación en vivo por grupo muscular y estado de los equipos', 'Lotação por grupo muscular e status dos equipamentos', 'Live-Auslastung nach Muskelgruppe und Gerätestatus', 'Affluence par groupe musculaire et état des équipements', '부위별 혼잡도와 사용 중인 기구 현황', '部位別の混雑状況とマシンの利用状態'],
  'live.altZones': ['Gym zones with equipment usage and wait counts', '健身房各区域器械使用量和等待人数', 'Zonas del gimnasio con uso de equipos y personas en espera', 'Áreas da academia com uso dos equipamentos e fila', 'Gerätenutzung und Wartende nach Gym-Bereich', 'Utilisation et attente par zone de la salle', '센터 구역별 기구 이용 현황과 대기 인원', 'エリア別のマシン利用状況と待ち人数'],
  'live.altAlternatives': ['Equipment wait times and available alternatives', '器械等待时间和可用替代器械', 'Tiempos de espera y alternativas disponibles', 'Tempo de espera e alternativas disponíveis', 'Wartezeiten und verfügbare Alternativen', 'Temps d’attente et alternatives disponibles', '기구별 대기 시간과 이용 가능한 대체 기구', '待ち時間と利用できる代替マシン'],
  'live.altEquipmentStatus': ['Live equipment availability and waiting status by machine', '按器械查看实时可用情况和等待状态', 'Disponibilidad y espera en tiempo real por equipo', 'Disponibilidade e espera em tempo real por equipamento', 'Live-Verfügbarkeit und Wartezeiten je Gerät', 'Disponibilité et attente en direct par équipement', '기구별 실시간 사용 가능 여부와 대기 현황', 'マシン別の空き状況と待ち時間'],
  'live.captionEquipmentStatus': ['Equipment availability & wait times', '器械空闲情况与等待时间', 'Disponibilidad y tiempos de espera', 'Disponibilidade e tempo de espera', 'Geräteverfügbarkeit & Wartezeiten', 'Disponibilité et temps d’attente', '기구 이용 현황과 대기 시간', 'マシンの利用状況と待ち時間'],
  'live.captionTraffic': ['GYM NOW · LIVE EQUIPMENT STATUS', 'GYM NOW · 器械实时状态', 'GYM NOW · ESTADO EN VIVO', 'GYM NOW · STATUS EM TEMPO REAL', 'GYM NOW · LIVE-GERÄTESTATUS', 'GYM NOW · ÉTAT EN DIRECT', 'GYM NOW · 부위별 실시간 혼잡도', 'GYM NOW · マシンのリアルタイム状況'],
  'live.captionZones': ['Traffic by workout zone', '按训练区域查看拥挤度', 'Ocupación por zona de entrenamiento', 'Lotação por área de treino', 'Auslastung nach Trainingsbereich', 'Affluence par zone d’entraînement', '운동 구역별 이용 상황', 'トレーニングエリア別の利用状況'],
  'live.captionAlternatives': ['Wait times & workout alternatives', '等待时间和替代动作', 'Esperas y alternativas de ejercicio', 'Espera e alternativas de exercício', 'Wartezeiten & Trainingsalternativen', 'Attente et alternatives d’exercice', '기구 대기 및 대체 운동', '待ち時間と代替エクササイズ'],
  'live.sideLabel': ['LESS WAITING · MORE LIFTING', '少等待 · 多训练', 'MENOS ESPERA · MÁS ENTRENAMIENTO', 'MENOS ESPERA · MAIS TREINO', 'WENIGER WARTEN · MEHR TRAINIEREN', 'MOINS D’ATTENTE · PLUS D’ENTRAÎNEMENT', '기다림은 줄이고 · 운동은 더 많이', '待ち時間を減らして · もっと鍛える'],
  'steps.kicker': ['SIMPLE FOR MEMBERS', '会员轻松上手', 'SENCILLO PARA MIEMBROS', 'SIMPLES PARA MEMBROS', 'EINFACH FÜR MITGLIEDER', 'SIMPLE POUR LES MEMBRES', 'SIMPLE FOR MEMBERS', '会員にとってシンプル'],
  'steps.titleOne': ['Easy to get started.', '轻松开启。', 'Empieza fácilmente.', 'Comece sem complicação.', 'Einfach loslegen.', 'Commencez facilement.', '시작은 간단하게,', '始め方はシンプル。'],
  'steps.titleTwo': ['Made for every workout.', '让每次训练更出色。', 'Hecho para cada entrenamiento.', 'Feito para cada treino.', 'Für jedes Training gemacht.', 'Pensé pour chaque séance.', '운동은 제대로.', 'トレーニングは本格的に。'],
  'steps.noteOne': ['No complicated setup or extra subscription fees.', '无需复杂设置，也无需额外订阅。', 'Sin configuraciones complicadas ni cuotas adicionales.', 'Sem configuração complicada ou taxas extras.', 'Keine komplizierte Einrichtung und keine Zusatzgebühren.', 'Aucune configuration complexe ni frais supplémentaires.', '복잡한 가입 절차나 추가 구독료는 없습니다.', '複雑な登録や追加料金はありません。'],
  'steps.noteTwo': ['Connect your gym and you’re ready to go.', '连接你的健身房，即可开始。', 'Conecta tu gimnasio y empieza.', 'Conecte sua academia e comece.', 'Verbinde dein Gym und leg los.', 'Connectez votre salle et commencez.', '내 GYM과 연결하면 바로 시작할 수 있어요.', 'ジムと連携すればすぐに始められます。'],
  'steps.stepOneTitle': ['Find your gym', '查找健身房', 'Encuentra tu gimnasio', 'Encontre sua academia', 'Finde dein Gym', 'Trouvez votre salle', '내 GYM 찾기', 'ジムを探す'],
  'steps.stepOneCopy': ['Search for a gym powered by KEEP SWEATING.', '搜索已接入 KEEP SWEATING 的健身房。', 'Busca un gimnasio que use KEEP SWEATING.', 'Busque uma academia parceira do KEEP SWEATING.', 'Suche ein Gym mit KEEP SWEATING.', 'Recherchez une salle partenaire KEEP SWEATING.', 'KEEP SWEATING을 지원하는 GYM을 검색하세요.', 'KEEP SWEATING対応のジムを検索。'],
  'steps.stepTwoTitle': ['Verify membership', '验证会员身份', 'Verifica tu membresía', 'Confirme sua matrícula', 'Mitgliedschaft bestätigen', 'Vérifiez votre adhésion', '회원 인증하기', '会員認証'],
  'steps.stepTwoCopy': ['Confirm your membership to connect your account.', '确认会员身份并连接账号。', 'Confirma tu membresía para conectar tu cuenta.', 'Confirme sua matrícula para conectar sua conta.', 'Bestätige deine Mitgliedschaft und verbinde dein Konto.', 'Confirmez votre adhésion pour connecter votre compte.', '해당 GYM의 회원인지 확인하면 연결이 완료돼요.', '会員確認が済めばアカウント連携完了。'],
  'steps.stepThreeTitle': ['Start training', '开始训练', 'Empieza a entrenar', 'Comece a treinar', 'Starte dein Training', 'Commencez à vous entraîner', '오늘 운동 시작', 'トレーニング開始'],
  'steps.stepThreeCopy': ['Unlock premium tools at no extra cost and train your way.', '免费使用进阶工具，按自己的节奏训练。', 'Usa herramientas premium sin costo y entrena a tu manera.', 'Use recursos premium sem custo e treine do seu jeito.', 'Nutze Premium-Funktionen gratis und trainiere auf deine Art.', 'Profitez des outils premium gratuitement et à votre rythme.', '프리미엄 기능을 무료로 이용하며, 나만의 페이스로 운동하세요.', 'プレミアム機能を無料で使って、自分のペースで鍛えましょう。'],
  'owners.kicker': ['FOR GYM OWNERS · THE OPERATIONS TOOLKIT', '为健身房经营者打造', 'PARA DUEÑOS · HERRAMIENTAS DE GESTIÓN', 'PARA GESTORES · FERRAMENTAS DE GESTÃO', 'FÜR GYM-BETREIBER · DAS MANAGEMENT-TOOLKIT', 'POUR LES GÉRANTS · VOS OUTILS DE GESTION', 'FOR GYM OWNERS · GYM 운영자용 서비스', 'ジム運営者向けツール'],
  'owners.titleOne': ['Run your gym', '让健身房运营', 'Gestiona tu gimnasio', 'Gerencie sua academia', 'Führe dein Gym', 'Gérez votre salle', '운영은 더 간편하게,', 'ジム運営を、'],
  'owners.titleTwo': ['with real insight.', '基于真实数据。', 'con datos reales.', 'com dados reais.', 'mit echten Einblicken.', 'avec des données fiables.', '성장은 데이터답게.', 'データでより賢く。'],
  'owners.copyOne': ['Manage members, memberships, revenue, and equipment in one place.', '在一个平台管理会员、会籍、营收和器械。', 'Gestiona miembros, membresías, ingresos y equipos desde un solo lugar.', 'Gerencie membros, planos, receita e equipamentos em um só lugar.', 'Verwalte Mitglieder, Mitgliedschaften, Umsatz und Geräte an einem Ort.', 'Gérez membres, abonnements, revenus et équipements au même endroit.', '회원 관리와 회원권 매출, 기구별 이용 현황을 한곳에서 확인하세요.', '会員、会員権、売上、マシンを一元管理。'],
  'owners.copyTwo': ['Make smarter decisions with real member activity—not guesswork.', '根据真实会员使用数据做出更明智的决策。', 'Toma mejores decisiones con actividad real, no con suposiciones.', 'Tome decisões melhores com dados reais de uso, não suposições.', 'Triff bessere Entscheidungen mit echten Nutzungsdaten statt Bauchgefühl.', 'Décidez grâce aux données réelles des membres, pas aux suppositions.', '실제 회원 데이터를 바탕으로 더 나은 GYM을 운영할 수 있어요.', '感覚ではなく、会員の実際の利用データをもとに運営を改善。'],
  'owners.button': ['Talk to our team', '联系合作团队', 'Habla con nuestro equipo', 'Fale com nossa equipe', 'Sprich mit unserem Team', 'Parlez à notre équipe', '파트너십 문의하기', '導入について相談する'],
  'owners.pricingAria': ['Gym pricing, free first month, and annual savings', '健身房定制价格、首月免费及年付优惠', 'Precios personalizados, primer mes gratis y ahorro anual', 'Preços personalizados, primeiro mês grátis e economia anual', 'Individuelle Preise, erster Monat gratis und Jahresrabatt', 'Tarifs personnalisés, premier mois offert et remise annuelle', 'GYM 맞춤 요금, 첫 달 무료, 연간 구독 할인', 'ジム別料金、初月無料、年間プラン割引'],
  'owners.tagStart': ['01 / FREE FIRST MONTH', '01 / 首月免费', '01 / PRIMER MES GRATIS', '01 / PRIMEIRO MÊS GRÁTIS', '01 / ERSTER MONAT GRATIS', '01 / PREMIER MOIS OFFERT', '01 / 첫 달 무료', '01 / 初月無料'],
  'owners.tagCustom': ['02 / CUSTOM PRICING', '02 / 定制价格', '02 / PRECIO PERSONALIZADO', '02 / PREÇO PERSONALIZADO', '02 / INDIVIDUELLER PREIS', '02 / TARIF PERSONNALISÉ', '02 / 맞춤 요금', '02 / 個別お見積もり'],
  'owners.tagAnnual': ['03 / ANNUAL PLAN', '03 / 年付方案', '03 / PLAN ANUAL', '03 / PLANO ANUAL', '03 / JAHRESPLAN', '03 / OFFRE ANNUELLE', '03 / 연간 구독', '03 / 年額プラン'],
  'owners.pricingKicker': ['PRICING · BUILT AROUND YOUR GYM', '价格 · 为你的健身房量身定制', 'PRECIOS · HECHOS PARA TU GIMNASIO', 'PREÇOS · FEITOS PARA SUA ACADEMIA', 'PREISE · PASSEND ZU DEINEM GYM', 'TARIFS · ADAPTÉS À VOTRE SALLE', 'GYM 맞춤 구독 플랜', '料金 · ジムに合わせてご提案'],
  'owners.pricingTitle': ['A better fit. A free start.', '更合适的方案，从免费开始。', 'Un plan a tu medida. Empieza gratis.', 'Um plano sob medida. Comece grátis.', 'Passend für dein Gym. Kostenlos starten.', 'Une offre sur mesure. Commencez gratuitement.', 'GYM에 맞춘 요금, 첫 달은 무료로.', 'ジムに合ったプランを。初月は無料。'],
  'owners.firstMonthTitle': ['Your first month is free.', '首月免费。', 'Tu primer mes es gratis.', 'Seu primeiro mês é grátis.', 'Der erste Monat ist kostenlos.', 'Votre premier mois est offert.', '첫 달은 무조건 무료입니다.', '最初の1か月は無料です。'],
  'owners.firstMonthCopy': ['Every monthly or annual plan starts with a free first month from your service start date.', '月度或年度订阅均从服务开始日起享首月免费。', 'El plan mensual o anual incluye un primer mes gratis desde el inicio del servicio.', 'O plano mensal ou anual inclui o primeiro mês grátis, a partir do início do serviço.', 'Monats- und Jahrespläne starten mit einem kostenlosen Monat ab Servicebeginn.', 'Les offres mensuelles et annuelles commencent par un mois offert dès le début du service.', '월간·연간 구독 모두 서비스 시작일부터 첫 달은 무료입니다.', '月額・年額プランとも、サービス開始日から最初の1か月は無料です。'],
  'owners.firstMonthCopyTwo': ['We use that time to tailor the setup to your gym and fix any mismatches.', '我们会利用这段时间适配你的健身房，并调整不合适之处。', 'Usamos ese período para adaptar la configuración a tu gimnasio y corregir cualquier desajuste.', 'Usamos esse período para ajustar a configuração à sua academia e corrigir incompatibilidades.', 'In dieser Zeit passen wir die Einrichtung an dein Gym an und beheben mögliche Abweichungen.', 'Nous mettons ce temps à profit pour adapter la configuration à votre salle et corriger les éventuels écarts.', '이 기간에 GYM 환경에 맞춰 세팅하고 맞지 않는 부분을 조정합니다.', 'この期間にジムに合わせて設定し、合わない点を調整します。'],
  'owners.customPriceTitle': ['Pricing tailored to your gym.', '为你的健身房定制价格。', 'Un precio hecho para tu gimnasio.', 'Preço sob medida para sua academia.', 'Individuelle Preise für dein Gym.', 'Un tarif adapté à votre salle.', 'GYM별 맞춤 요금 산정', 'ジムごとに料金をお見積もり'],
  'owners.customPriceCopy': ['Every gym is different.', '每家健身房都不一样。', 'Cada gimnasio es distinto.', 'Cada academia é diferente.', 'Jedes Gym ist anders.', 'Chaque salle est différente.', 'GYM마다 환경이 다릅니다.', 'ジムごとに環境は異なります。'],
  'owners.customPriceCopyTwo': ['We set your exact price in consultation, based on member count, equipment inventory, and your needs.', '我们会结合会员人数、器械数量和实际需求，通过咨询确定准确价格。', 'Definimos el precio exacto en una consulta, según el número de miembros, los equipos y tus necesidades.', 'Definimos o valor exato em uma conversa, considerando membros, equipamentos e necessidades.', 'Den genauen Preis legen wir im Gespräch fest – nach Mitgliederzahl, Gerätebestand und Bedarf.', 'Nous établissons le tarif exact après échange, selon le nombre de membres, les équipements et vos besoins.', '회원 수와 기구 수, 운영 상황을 상담해 정확한 요금을 산정합니다.', '会員数、設備数、ご要望を伺い、相談のうえ正確な料金をご提案します。'],
  'owners.annualTitle': ['Save 10% with an annual plan.', '选择年付方案，节省 10%。', 'Ahorra un 10% con el plan anual.', 'Economize 10% no plano anual.', 'Mit dem Jahresplan 10 % sparen.', 'Économisez 10 % avec l’offre annuelle.', '연간 구독 시 10% 할인', '年額プランなら10％割引'],
  'owners.annualCopy': ['The annual subscription is 10% less than the total of 12 monthly payments.', '年付订阅比按月支付12个月的总额优惠10%。', 'La suscripción anual cuesta un 10% menos que 12 mensualidades.', 'A assinatura anual custa 10% menos que o total de 12 mensalidades.', 'Das Jahresabo kostet 10 % weniger als zwölf Monatszahlungen zusammen.', 'L’abonnement annuel coûte 10 % de moins que douze mensualités.', '연간 구독료는 월간 요금 12개월 합계보다 10% 저렴합니다.', '年額プランは月額料金12か月分の合計から10％割引です。'],
  'owners.annualCopyTwo': ['Your first month is still free.', '首月仍免费。', 'El primer mes también es gratis.', 'O primeiro mês também é grátis.', 'Der erste Monat bleibt kostenlos.', 'Le premier mois reste offert.', '첫 달 무료 혜택도 적용됩니다.', '初月無料も適用されます。'],
  'owners.galleryAria': ['GYM management dashboard screenshots', '健身房管理后台截图', 'Capturas del panel de gestión del gimnasio', 'Imagens do painel de gestão da academia', 'Screenshots der Gym-Verwaltung', 'Captures du tableau de bord de la salle', 'GYM 운영자용 관리 화면', 'ジム管理ダッシュボード画面'],
  'owners.altDashboard': ['Live operations dashboard for occupancy, equipment activity, and retention', '查看客流、器械使用和会员留存的实时运营面板', 'Panel en vivo de afluencia, actividad de equipos y retención', 'Painel em tempo real de ocupação, equipamentos e retenção', 'Live-Dashboard für Auslastung, Gerätenutzung und Mitgliederbindung', 'Tableau de bord en direct : fréquentation, équipements et fidélisation', '실시간 입장 인원, 기구 가동률, 회원 유지 현황 대시보드', '来館数、マシン稼働率、会員継続状況を確認する運営画面'],
  'owners.altMembers': ['Member status, attendance, renewals, and payment management', '管理会员状态、出勤、续费和付款', 'Gestión de estado, asistencia, renovaciones y pagos', 'Gestão de status, presença, renovações e pagamentos', 'Verwaltung von Mitgliedsstatus, Anwesenheit, Verlängerungen und Zahlungen', 'Gestion des membres, présences, renouvellements et paiements', '회원 상태와 출결, 만료일, 결제 관리 화면', '会員状況、出席、更新、支払いを管理する画面'],
  'owners.altSales': ['Membership products, sales, and payment status', '会籍产品、销售和付款状态', 'Planes, ventas y estado de pagos', 'Planos, vendas e status de pagamento', 'Mitgliedschaften, Verkäufe und Zahlungsstatus', 'Offres, ventes et statut des paiements', '회원권 상품과 매출, 결제 상태 관리 화면', '会員プラン、売上、支払い状況の管理画面'],
  'owners.altEquipment': ['Equipment usage, wait times, and workout guide management', '管理器械使用、等待时间和训练指南', 'Gestión del uso de equipos, esperas y guías de ejercicios', 'Gestão do uso dos equipamentos, filas e guias de exercícios', 'Verwaltung von Gerätenutzung, Wartezeiten und Trainingsanleitungen', 'Gestion des équipements, attentes et guides d’entraînement', '기구별 이용 상태, 대기 인원, 운동 가이드 관리 화면', 'マシン利用状況、待ち人数、トレーニングガイドを管理する画面'],
  'owners.altRetention': ['Gym member churn risk overview and retention alerts', '会员流失风险概览与留存提醒', 'Riesgo de abandono de miembros y alertas de retención', 'Risco de cancelamento de membros e alertas de retenção', 'Überblick zu Abwanderungsrisiken und Bindungswarnungen', 'Aperçu du risque de départ et alertes de fidélisation', '회원 이탈 위험과 유지 관리 알림 화면', '会員の離脱リスクと継続支援アラート'],
  'owners.tagRetention': ['04 / RETENTION', '04 / 会员留存', '04 / RETENCIÓN', '04 / RETENÇÃO', '04 / MITGLIEDERBINDUNG', '04 / FIDÉLISATION', '04 / RETENTION', '04 / 継続支援'],
  'owners.captionRetention': ['Spot churn risk early', '及早发现流失风险', 'Detecta el riesgo de abandono a tiempo', 'Identifique o risco de cancelamento cedo', 'Abwanderungsrisiken früh erkennen', 'Repérez tôt les risques de départ', '이탈 위험을 미리 파악', '離脱リスクを早期に把握'],
  'owners.tagOperations': ['01 / OPERATIONS', '01 / 运营', '01 / OPERACIONES', '01 / OPERAÇÕES', '01 / BETRIEB', '01 / OPÉRATIONS', '01 / OPERATIONS', '01 / 運営'],
  'owners.captionOperations': ['A live view of your gym', '实时运营一览', 'Vista en vivo del gimnasio', 'Visão ao vivo da academia', 'Live-Übersicht deines Gyms', 'Vue en direct de votre salle', '한눈에 보는 운영 현황', 'ジムの運営状況を一覧'],
  'owners.tagMembers': ['02 / MEMBERS', '02 / 会员', '02 / MIEMBROS', '02 / MEMBROS', '02 / MITGLIEDER', '02 / MEMBRES', '02 / MEMBERS', '02 / 会員'],
  'owners.captionMembers': ['Member & attendance management', '会员与出勤管理', 'Gestión de miembros y asistencia', 'Gestão de membros e presença', 'Mitglieder- & Anwesenheitsverwaltung', 'Gestion des membres et présences', '회원 · 출결 관리', '会員・出席管理'],
  'owners.tagSales': ['03 / MEMBERSHIPS', '03 / 会籍', '03 / MEMBRESÍAS', '03 / PLANOS', '03 / MITGLIEDSCHAFTEN', '03 / ABONNEMENTS', '03 / MEMBERSHIPS', '03 / 会員プラン'],
  'owners.captionSales': ['Memberships & revenue', '会籍与营收', 'Membresías e ingresos', 'Planos e receita', 'Mitgliedschaften & Umsatz', 'Abonnements et revenus', '회원권 · 매출 관리', '会員プラン・売上'],
  'owners.tagEquipment': ['05 / EQUIPMENT INSIGHTS', '05 / 器械数据', '05 / DATOS DE EQUIPOS', '05 / DADOS DOS EQUIPAMENTOS', '05 / GERÄTEDATEN', '05 / DONNÉES ÉQUIPEMENTS', '05 / EQUIPMENT INSIGHTS', '05 / マシンデータ'],
  'owners.captionEquipment': ['Equipment usage data', '器械使用数据', 'Datos de uso de equipos', 'Dados de uso dos equipamentos', 'Daten zur Gerätenutzung', 'Données d’utilisation des équipements', '기구별 이용 데이터', 'マシン利用データ'],
  'owners.benefitOneTitle': ['See operations at a glance', '运营情况一目了然', 'Controla la operación de un vistazo', 'Veja a operação de uma só vez', 'Betrieb auf einen Blick', 'Toute l’activité en un coup d’œil', '운영 현황을 한눈에', '運営状況をひと目で'],
  'owners.benefitOneCopy': ['Visits · attendance · activity', '到访 · 出勤 · 使用情况', 'Visitas · asistencia · actividad', 'Visitas · presença · atividade', 'Besuche · Anwesenheit · Aktivität', 'Visites · présences · activité', '입장 · 출결 · 이용 상태', '来館・出席・利用状況'],
  'owners.benefitTwoTitle': ['Listen through data', '用数据倾听会员', 'Escucha a tus miembros con datos', 'Entenda seus membros com dados', 'Mit Daten auf Mitglieder hören', 'Écoutez vos membres grâce aux données', '회원의 목소리를 데이터로', 'データで会員の声を知る'],
  'owners.benefitTwoCopy': ['Equipment usage · member feedback', '器械使用 · 会员反馈', 'Uso de equipos · opiniones', 'Uso de equipamentos · opiniões', 'Gerätenutzung · Feedback', 'Usage des équipements · avis membres', '기구별 이용 · 리뷰 분석', 'マシン利用・会員レビュー'],
  'owners.benefitThreeTitle': ['Invest with confidence', '做出更有把握的投入', 'Invierte con confianza', 'Invista com confiança', 'Mit Sicherheit investieren', 'Investissez en confiance', '더 나은 투자 결정', '納得のいく投資判断'],
  'owners.benefitThreeCopy': ['Build what members value', '打造会员真正需要的空间', 'Crea lo que tus miembros valoran', 'Invista no que seus membros valorizam', 'Schaffe, was Mitglieder schätzen', 'Créez ce qui compte pour vos membres', '회원이 원하는 공간', '会員が求める空間づくり'],
  'owners.bottomNote': ['BETTER GYM · BETTER COMMUNITY', '更好的健身房 · 更好的社群', 'MEJOR GIMNASIO · MEJOR COMUNIDAD', 'MELHOR ACADEMIA · MELHOR COMUNIDADE', 'BESSERES GYM · STÄRKERE COMMUNITY', 'MEILLEURE SALLE · MEILLEURE COMMUNAUTÉ', 'BETTER GYM · BETTER COMMUNITY', 'より良いジム · より良いコミュニティ'],
  'faq.kicker': ['GOOD TO KNOW', '常见问题', 'INFORMACIÓN ÚTIL', 'BOM SABER', 'GUT ZU WISSEN', 'BON À SAVOIR', 'GOOD TO KNOW', 'よくある質問'],
  'faq.titleOne': ['Questions?', '有疑问？', '¿Preguntas?', 'Dúvidas?', 'Fragen?', 'Des questions ?', '궁금한 점이', 'ご質問は'],
  'faq.titleTwo': ["We've got answers.", '我们来解答。', 'Tenemos respuestas.', 'A gente responde.', 'Wir haben Antworten.', 'Nous avons les réponses.', '있으신가요?', 'ありますか？'],
  'faq.intro': ["We're happy to answer any other questions.", '如有其他问题，我们很乐意为你解答。', 'Estamos aquí para resolver cualquier otra duda.', 'Estamos aqui para esclarecer qualquer outra dúvida.', 'Wir beantworten gern alle weiteren Fragen.', 'Nous répondrons volontiers à vos autres questions.', '더 궁금한 점이 있다면 언제든 편하게 문의해주세요.', 'ほかにご不明な点があれば、お気軽にご相談ください。'],
  'faq.contact': ['Get in touch', '联系我们', 'Contáctanos', 'Fale conosco', 'Kontakt aufnehmen', 'Nous contacter', '문의하기', 'お問い合わせ'],
  'faq.qOne': ['Is KEEP SWEATING really free?', 'KEEP SWEATING 真的是免费的吗？', '¿KEEP SWEATING es realmente gratis?', 'O KEEP SWEATING é mesmo gratuito?', 'Ist KEEP SWEATING wirklich kostenlos?', 'KEEP SWEATING est-il vraiment gratuit ?', 'KEEP SWEATING은 정말 무료인가요?', 'KEEP SWEATINGは本当に無料ですか？'],
  'faq.aOneOne': ['Members of partner gyms can use the core app features at no extra subscription cost.', '合作健身房的会员无需额外订阅费即可使用应用核心功能。', 'Los miembros de gimnasios asociados usan las funciones principales sin cuota adicional.', 'Membros de academias parceiras usam os principais recursos sem taxa extra.', 'Mitglieder von Partner-Gyms nutzen die Kernfunktionen ohne Zusatzgebühr.', 'Les membres des salles partenaires accèdent aux fonctions principales sans frais.', 'KEEP SWEATING을 도입한 GYM의 회원은 추가 구독료 없이 주요 기능을 이용할 수 있어요.', '提携ジムの会員は、追加料金なしで主要機能を利用できます。'],
  'faq.aOneTwo': ['That includes workout logs, routines, and AI feedback.', '包括训练记录、计划和 AI 反馈。', 'Incluye registros, rutinas y comentarios de IA.', 'Inclui registros, rotinas e feedback por IA.', 'Dazu gehören Trainingsprotokolle, Routinen und KI-Feedback.', 'Cela inclut le suivi, les routines et les conseils IA.', '운동 기록과 루틴, AI 피드백도 포함됩니다.', 'トレーニング記録、ルーティン、AIフィードバックも含まれます。'],
  'faq.qTwo': ['Which gyms can use the app?', '哪些健身房可以使用？', '¿Qué gimnasios pueden usar la app?', 'Quais academias podem usar o app?', 'Welche Gyms können die App nutzen?', 'Quelles salles peuvent utiliser l’app ?', '어떤 GYM에서 사용할 수 있나요?', 'どのジムで利用できますか？'],
  'faq.aTwoOne': ['The app is available to members of KEEP SWEATING partner gyms.', 'KEEP SWEATING 合作健身房的会员可以使用。', 'Está disponible para miembros de gimnasios asociados.', 'Está disponível para membros das academias parceiras.', 'Die App ist für Mitglieder von KEEP SWEATING Partner-Gyms verfügbar.', 'L’app est disponible aux membres des salles partenaires.', 'KEEP SWEATING 파트너 GYM의 회원이라면 사용할 수 있습니다.', 'KEEP SWEATING提携ジムの会員が利用できます。'],
  'faq.aTwoTwo': ['Search in the app or ask your gym if they have joined.', '可在应用中搜索，或向你的健身房咨询是否已加入。', 'Búscalo en la app o pregunta en tu gimnasio.', 'Pesquise no app ou pergunte à sua academia.', 'Suche in der App oder frage direkt in deinem Gym nach.', 'Recherchez dans l’app ou demandez à votre salle.', '도입 여부는 앱에서 검색하거나 GYM에 직접 문의해주세요.', 'アプリで検索するか、ジムに直接お問い合わせください。'],
  'faq.qThree': ['How can my gym become a partner?', '我的健身房如何成为合作伙伴？', '¿Cómo puede asociarse mi gimnasio?', 'Como minha academia pode ser parceira?', 'Wie wird mein Gym Partner?', 'Comment ma salle peut-elle devenir partenaire ?', 'GYM은 어떻게 도입할 수 있나요?', 'ジムが導入するにはどうすればよいですか？'],
  'faq.aThreeOne': ["We tailor a subscription plan to your gym's size, equipment, and needs.", '我们会根据健身房规模、器械和需求定制订阅方案。', 'Adaptamos el plan al tamaño, equipos y necesidades de tu gimnasio.', 'Adaptamos o plano ao tamanho, equipamentos e necessidades da academia.', 'Wir passen den Tarif an Größe, Ausstattung und Bedarf deines Gyms an.', 'Nous adaptons l’offre à la taille, aux équipements et aux besoins de votre salle.', '회원 수와 보유 기구 등 GYM 운영 환경에 맞는 구독 플랜을 안내해드립니다.', '規模や設備など、ジムの環境に合わせたプランをご案内します。'],
  'faq.aThreeTwo': ['Use the contact button below to start a conversation.', '点击下方联系按钮，开始咨询。', 'Usa el botón de contacto para iniciar una conversación.', 'Use o botão abaixo para iniciar uma conversa.', 'Nutze den Kontakt-Button und sprich mit uns.', 'Utilisez le bouton ci-dessous pour nous contacter.', '아래 문의 버튼으로 편하게 상담을 신청해주세요.', '下のボタンからお気軽にご相談ください。'],
  'faq.qFour': ['Can members learn to use our equipment?', '会员可以学习如何使用健身房器械吗？', '¿Pueden aprender a usar nuestros equipos?', 'Os membros podem aprender a usar os equipamentos?', 'Können Mitglieder den Umgang mit Geräten lernen?', 'Les membres peuvent-ils apprendre à utiliser les équipements ?', 'GYM에 있는 기구별 운동법도 볼 수 있나요?', 'ジムのマシンの使い方も確認できますか？'],
  'faq.aFourOne': ['Partner gyms can provide workout guides tailored to their equipment.', '合作健身房可提供适配本馆器械的训练指南。', 'Los gimnasios asociados pueden ofrecer guías adaptadas a sus equipos.', 'As academias parceiras podem oferecer guias adaptados aos equipamentos.', 'Partner-Gyms können passende Anleitungen für ihre Geräte bereitstellen.', 'Les salles partenaires peuvent proposer des guides adaptés à leurs équipements.', '파트너 GYM은 보유 기구에 맞춘 운동법 콘텐츠를 제공할 수 있어요.', '提携ジムは、導入設備に合わせたトレーニングガイドを提供できます。'],
  'faq.aFourTwo': ['That helps members make better use of the space they train in.', '帮助会员更好地利用所在健身房的空间。', 'Así los miembros aprovechan mejor su gimnasio.', 'Assim, os membros aproveitam melhor o espaço da academia.', 'So nutzen Mitglieder ihr Gym noch besser.', 'Les membres profitent ainsi mieux de leur salle.', '회원은 실제 운동 공간을 더 효율적으로 활용할 수 있어요.', '会員はトレーニング環境をより有効に活用できます。'],
  'cta.kicker': ["LET'S KEEP SWEATING", '一起继续挥汗', 'SIGAMOS ENTRENANDO', 'VAMOS TREINAR JUNTOS', 'LET’S KEEP SWEATING', 'CONTINUONS À TRANSPIRER', "LET'S KEEP SWEATING", '一緒に汗を流そう'],
  'cta.titleOne': ['Your next level', '你的下一个突破', 'Tu próximo nivel', 'Seu próximo nível', 'Dein nächstes Level', 'Votre prochain niveau', '다음 레벨을 향해,', '次のレベルへ'],
  'cta.titleTwo': ['starts together.', '从此刻共同开始。', 'empieza juntos.', 'começa junto.', 'beginnt gemeinsam.', 'commence ensemble.', '함께 움직여요.', '一緒に進もう。'],
  'cta.copyOne': ['A better training experience for every member.', '为每位会员带来更好的训练体验。', 'Una mejor experiencia para cada miembro.', 'Uma experiência melhor para cada membro.', 'Ein besseres Trainingserlebnis für jedes Mitglied.', 'Une meilleure expérience d’entraînement pour chaque membre.', '회원에게는 더 나은 운동 경험을 제공합니다.', 'すべての会員に、より良いトレーニング体験を。'],
  'cta.copyTwo': ['Sustainable growth for every gym.', '助力每家健身房持续成长。', 'Crecimiento sostenible para cada gimnasio.', 'Crescimento sustentável para cada academia.', 'Nachhaltiges Wachstum für jedes Gym.', 'Une croissance durable pour chaque salle.', 'GYM에는 지속 가능한 성장을 지원합니다.', 'すべてのジムに、持続可能な成長を。'],
  'cta.button': ['Bring KEEP SWEATING to your gym', '让你的健身房加入 KEEP SWEATING', 'Lleva KEEP SWEATING a tu gimnasio', 'Leve o KEEP SWEATING para sua academia', 'Hol KEEP SWEATING in dein Gym', 'Proposez KEEP SWEATING à votre salle', '우리 GYM 도입 문의하기', 'ジムへの導入を相談する'],
  'contact.emailLabel': ['Official company email', '官方邮箱', 'Correo oficial de la empresa', 'E-mail oficial da empresa', 'Offizielle Unternehmens-E-Mail', 'E-mail officiel de l’entreprise', '회사 공식 이메일', '会社の公式メール'],
  'footer.tagline': ['Make every gym a better place to train.', '让每家健身房都成为更好的训练空间。', 'Hagamos de cada gimnasio un mejor lugar para entrenar.', 'Vamos tornar cada academia um lugar melhor para treinar.', 'Mach jedes Gym zu einem besseren Trainingsort.', 'Faisons de chaque salle un meilleur lieu d’entraînement.', 'GYM을 최고로, 운동을 더 효율적으로.', 'すべてのジムを、より良いトレーニングの場に。'],
  'footer.copyright': ['© 2026 KEEP SWEATING · ALL RIGHTS RESERVED', '© 2026 KEEP SWEATING · 保留所有权利', '© 2026 KEEP SWEATING · TODOS LOS DERECHOS RESERVADOS', '© 2026 KEEP SWEATING · TODOS OS DIREITOS RESERVADOS', '© 2026 KEEP SWEATING · ALLE RECHTE VORBEHALTEN', '© 2026 KEEP SWEATING · TOUS DROITS RÉSERVÉS', '© 2026 KEEP SWEATING · ALL RIGHTS RESERVED', '© 2026 KEEP SWEATING · ALL RIGHTS RESERVED'],
  'footer.contact': ['CONTACT ↗', '联系 ↗', 'CONTACTO ↗', 'CONTATO ↗', 'KONTAKT ↗', 'CONTACT ↗', 'CONTACT ↗', 'お問い合わせ ↗'],
  'footer.top': ['BACK TO TOP ↑', '返回顶部 ↑', 'VOLVER ARRIBA ↑', 'VOLTAR AO TOPO ↑', 'ZURÜCK NACH OBEN ↑', 'RETOUR EN HAUT ↑', 'BACK TO TOP ↑', 'トップへ戻る ↑']
}

const languagePicker = document.querySelector('#language-picker')
const languageTrigger = document.querySelector('#language-trigger')
const languageMenu = document.querySelector('#language-menu')
const languageCurrent = document.querySelector('#language-current')
const languageOptions = [...document.querySelectorAll('[data-language-option]')]
const menuButton = document.querySelector('.menu-toggle')
const navigation = document.querySelector('.primary-navigation')
let currentLanguage = 'en'
const languageCodes = { en: 'EN', zh: 'ZH', es: 'ES', pt: 'PT', de: 'DE', fr: 'FR', ko: 'KO', ja: 'JA' }
const languageNames = { en: 'English', zh: '中文', es: 'Español', pt: 'Português', de: 'Deutsch', fr: 'Français', ko: '한국어', ja: '日本語' }

function closeLanguageMenu(returnFocus = false) {
  if (!languageMenu || !languageTrigger) return
  languageMenu.hidden = true
  languageTrigger.setAttribute('aria-expanded', 'false')
  if (returnFocus) languageTrigger.focus()
}

function setLanguage(language) {
  const selectedLanguage = language in languageIndexes ? language : 'en'
  const languageIndex = languageIndexes[selectedLanguage]
  currentLanguage = selectedLanguage
  document.documentElement.lang = languageTags[selectedLanguage]

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const value = copy[element.dataset.i18n]?.[languageIndex]
    if (value !== undefined) element.textContent = value
  })

  document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
    const value = copy[element.dataset.i18nAria]?.[languageIndex]
    if (value === undefined) return
    if (element.tagName === 'IMG') element.alt = value
    else element.setAttribute('aria-label', value)
  })

  document.querySelectorAll('[data-i18n-content]').forEach((element) => {
    const value = copy[element.dataset.i18nContent]?.[languageIndex]
    if (value !== undefined) element.setAttribute('content', value)
  })

  const title = document.querySelector('title[data-i18n]')
  if (title) document.title = copy[title.dataset.i18n]?.[languageIndex] ?? document.title

  if (languageCurrent) languageCurrent.textContent = languageCodes[selectedLanguage]
  if (languageTrigger) {
    languageTrigger.setAttribute('aria-label', `${copy['nav.language'][languageIndex]}: ${languageNames[selectedLanguage]}`)
  }
  if (languageMenu) languageMenu.setAttribute('aria-label', copy['nav.language'][languageIndex])
  languageOptions.forEach((option) => {
    const selected = option.dataset.languageOption === selectedLanguage
    option.classList.toggle('is-selected', selected)
    option.setAttribute('aria-selected', String(selected))
  })
  if (menuButton) {
    const menuLabel = menuButton.getAttribute('aria-expanded') === 'true' ? 'nav.menuClose' : 'nav.menuOpen'
    menuButton.setAttribute('aria-label', copy[menuLabel][languageIndex])
  }

  try {
    localStorage.setItem('keep-sweating-language', selectedLanguage)
  } catch {
    // Language switching still works for this visit when storage is unavailable.
  }
}

if (languageTrigger && languageMenu) {
  languageTrigger.addEventListener('click', () => {
    const opening = languageMenu.hidden
    languageMenu.hidden = !opening
    languageTrigger.setAttribute('aria-expanded', String(opening))
    if (opening) languageOptions.find((option) => option.dataset.languageOption === currentLanguage)?.focus()
  })

  languageOptions.forEach((option, index) => {
    option.addEventListener('click', () => {
      setLanguage(option.dataset.languageOption)
      closeLanguageMenu(true)
    })
    option.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeLanguageMenu(true)
        return
      }
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
      event.preventDefault()
      const direction = event.key === 'ArrowDown' ? 1 : -1
      languageOptions[(index + direction + languageOptions.length) % languageOptions.length].focus()
    })
  })

  document.addEventListener('click', (event) => {
    if (!languagePicker?.contains(event.target)) closeLanguageMenu()
  })
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !languageMenu.hidden) closeLanguageMenu(true)
  })
}

let savedLanguage = 'en'
try {
  savedLanguage = localStorage.getItem('keep-sweating-language') || 'en'
} catch {
  savedLanguage = 'en'
}
setLanguage(savedLanguage)

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true'
    menuButton.setAttribute('aria-expanded', String(!isOpen))
    menuButton.setAttribute('aria-label', copy[isOpen ? 'nav.menuOpen' : 'nav.menuClose'][languageIndexes[currentLanguage]])
    navigation.classList.toggle('is-open', !isOpen)
  })

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false')
      menuButton.setAttribute('aria-label', copy['nav.menuOpen'][languageIndexes[currentLanguage]])
      navigation.classList.remove('is-open')
    })
  })
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'))
    if (!target) return
    event.preventDefault()
    target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    history.replaceState(null, '', link.getAttribute('href'))
  })
})
