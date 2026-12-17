/* ============================================================================
   Jerome Lau Personal Website — Unified Client-Side Bilingual Runtime (EN/ZH)
   In-place language switching across every page with localStorage persistence.
   ============================================================================ */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'jerome_site_lang';
  var LEGACY_TOPICS_KEY = 'jerome_topics_lang';

  var cache = [];

  function setHtml(el, lang, zhHtml) {
    if (!el) return;
    if (el.dataset.i18nOrigHtml === undefined) {
      el.dataset.i18nOrigHtml = el.innerHTML;
      cache.push({ el: el, type: 'html' });
    }
    el.innerHTML = lang === 'zh' ? zhHtml : el.dataset.i18nOrigHtml;
  }

  function setText(el, lang, zhText) {
    if (!el) return;
    if (el.dataset.i18nOrigText === undefined) {
      el.dataset.i18nOrigText = el.textContent;
      cache.push({ el: el, type: 'text' });
    }
    el.textContent = lang === 'zh' ? zhText : el.dataset.i18nOrigText;
  }

  function setPlaceholder(el, lang, zhPlaceholder) {
    if (!el) return;
    if (el.dataset.i18nOrigPlaceholder === undefined) {
      el.dataset.i18nOrigPlaceholder = el.getAttribute('placeholder') || '';
    }
    el.setAttribute('placeholder', lang === 'zh' ? zhPlaceholder : el.dataset.i18nOrigPlaceholder);
  }

  function getPageName() {
    var path = (window.location.pathname || '').split('/').pop() || 'index.html';
    if (!path || path === '/') return 'index.html';
    return path.toLowerCase();
  }

  function getInitialLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var q = params.get('lang');
      if (q === 'zh' || q === 'en') return q;
      var saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_TOPICS_KEY);
      if (saved === 'zh' || saved === 'en') return saved;
    } catch (e) {}
    return 'en';
  }

  function persistLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
      localStorage.setItem(LEGACY_TOPICS_KEY, lang);
      var url = new URL(window.location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.set('lang', lang);
        window.history.replaceState(null, '', url.toString());
      }
    } catch (e) {}
  }

  function applyChrome(lang, page) {
    // 1. Toggle buttons
    document.querySelectorAll('.lang-toggle-label, #topicLangLabel').forEach(function (el) {
      el.textContent = lang === 'zh' ? 'EN' : 'CN';
    });
    document.querySelectorAll('.mobile-lang-toggle-label, #mobileTopicLangLabel').forEach(function (el) {
      el.textContent = lang === 'zh' ? 'Switch to English (EN)' : '切换中文 (CN)';
    });
    document.querySelectorAll('.mobile-lang-row > span').forEach(function (el) {
      setText(el, lang, '语言 / Language:');
    });

    // 2. Desktop top nav
    var navLinks = document.querySelectorAll('.nav-center-menu > li > a');
    var topLabels = {
      'about.html': '关于我',
      'projects.html': '学术成果',
      'topics.html': '深度专栏',
      'blog.html': '博客',
      'contact.html': '联系我'
    };
    navLinks.forEach(function (a) {
      var href = (a.getAttribute('href') || '').split('?')[0].split('#')[0];
      if (!topLabels[href]) return;
      if (a.classList.contains('nav-dropdown-trigger')) {
        setText(a.querySelector('span'), lang, topLabels[href]);
      } else {
        setText(a, lang, topLabels[href]);
      }
    });

    // 3. 9-Topic dropdown
    var topicZh = {
      '#topic-01': '01 / Books · 阅读',
      '#topic-02': '02 / Travel · 旅行',
      '#topic-03': '03 / Psychology · 心理',
      '#topic-04': '04 / Thoughts · 思考',
      '#topic-05': '05 / Music & Sports',
      '#topic-06': '06 / Learning · 学习',
      '#topic-07': '07 / Research · 科研',
      '#topic-08': '08 / Economy · 经济',
      '#topic-09': '09 / Health · 健康'
    };
    document.querySelectorAll('.nav-dropdown-menu .dropdown-item').forEach(function (item) {
      var href = item.getAttribute('href') || '';
      var hashIdx = href.indexOf('#');
      var firstSpan = item.querySelector('span:first-child');
      if (item.classList.contains('dropdown-item-all')) {
        setText(firstSpan, lang, '浏览全部 9 大主题');
      } else if (hashIdx !== -1) {
        var h = href.slice(hashIdx);
        if (topicZh[h]) setText(firstSpan, lang, topicZh[h]);
      }
    });

    // 4. Mobile nav links
    var mobileLabels = {
      'index.html': '首页',
      'about.html': '关于我',
      'projects.html': '学术成果',
      'topics.html': '深度专栏',
      'blog.html': '博客',
      'contact.html': '联系我'
    };
    document.querySelectorAll('.mobile-nav-links .mobile-nav-link').forEach(function (a) {
      var href = (a.getAttribute('href') || '').split('?')[0].split('#')[0];
      if (mobileLabels[href]) setText(a, lang, mobileLabels[href]);
    });

    // 5. Search placeholders & breadcrumbs
    document.querySelectorAll('.nav-search-input').forEach(function (inp) {
      if (page === 'index.html') setPlaceholder(inp, lang, '搜索 (如 DAC, 科比)...');
      else if (page === 'topics.html') setPlaceholder(inp, lang, '搜索 9 个主题...');
      else if (page === 'projects.html') setPlaceholder(inp, lang, '搜索论文或项目...');
      else if (page === 'blog.html') setPlaceholder(inp, lang, '搜索文章...');
      else setPlaceholder(inp, lang, '站内搜索...');
    });
    document.querySelectorAll('.breadcrumb-link').forEach(function (a) {
      var txt = (a.textContent || '').trim();
      if (txt.indexOf('All Research Output') !== -1) setText(a, lang, '← 返回全部科研成果');
      else if (txt.indexOf('Back to Research') !== -1) setText(a, lang, '← 返回科研项目与论文目录');
    });

    // 6. Editorial Footer
    setText(
      document.querySelector('.footer-bio'),
      lang,
      '动力工程研究者，深耕直接空气碳捕集（DAC）与全生命周期评估（LCA）。天生敏锐，笃定于行。'
    );
    var colHeadings = document.querySelectorAll('.footer-col-heading');
    if (colHeadings[0]) setText(colHeadings[0], lang, '导航探索');
    if (colHeadings[1]) setText(colHeadings[1], lang, '写作与专栏');
    if (colHeadings[2]) setText(colHeadings[2], lang, '联系与社交');

    document.querySelectorAll('.footer-text-link').forEach(function (a) {
      var href = a.getAttribute('href') || '';
      if (href === 'about.html') setText(a, lang, '关于刘心宇 (About)');
      else if (href === 'projects.html') setText(a, lang, '科研论文与项目');
      else if (href === 'topics.html' || href === 'topics.html?lang=zh') setText(a, lang, '9 大主题专栏 (Topics)');
      else if (href === 'contact.html') setText(a, lang, '联系与交流');
      else if (href === 'https://jerome824.vercel.app/' || href === 'https://blog.jeromelau.loc.cc/') setText(a, lang, 'Notion 独立博客');
      else if (href === 'blog.html') setText(a, lang, '精选随笔长文');
      else if (href === 'index.html#the-creed' || href === '#the-creed') setText(a, lang, '曼巴精神');
      else if (href.indexOf('github.com') !== -1) setText(a, lang, 'GitHub');
      else if (href.indexOf('linkedin.com') !== -1) setText(a, lang, '领英 LinkedIn');
      else if (href.indexOf('mailto:') === 0) setText(a, lang, 'Email');
    });

    var legalLinks = document.querySelectorAll('.footer-legal-menu a');
    var legalZh = { 'Privacy Policy': '隐私说明', 'Disclaimer': '免责声明', 'Terms of Use': '使用条款', 'Sitemap': '网站地图' };
    legalLinks.forEach(function (a) {
      var orig = a.dataset.i18nOrigText || a.textContent.trim();
      if (legalZh[orig]) setText(a, lang, legalZh[orig]);
    });
  }

  function applyIndex(lang) {
    if (lang === 'zh') {
      document.title = 'Jerome Lau · 不停向前';
    } else if (!document.body.dataset.origTitle) {
      document.body.dataset.origTitle = document.title;
    } else {
      document.title = document.body.dataset.origTitle;
    }

    // Act 1 Hero
    setText(document.querySelector('#hero .editorial-kicker'), lang, '欢迎 · 允许我们做真实的自己 (Permission to Be Human)');
    setHtml(
      document.querySelector('#hero .hero-title'),
      lang,
      '漫漫长途：<span class="hero-highlight-them">任彼由彼</span>，<span class="hero-highlight-me">由我由心</span>。'
    );
    setText(
      document.querySelector('#hero .hero-lead'),
      lang,
      '天生敏锐的观察者，笃定前行的实践者。动力工程研究者，深耕直接空气碳捕集（DAC）与气候负排放系统，兼怀对人类心理与辽阔世界的持久探索。'
    );
    var heroBadges = document.querySelectorAll('#hero .hero-badge');
    if (heroBadges[0]) setHtml(heroBadges[0], lang, '<b>研究聚焦：</b>气候变化与碳捕集');
    if (heroBadges[1]) setHtml(heroBadges[1], lang, '<b>热爱方向：</b>探索广阔世界');
    if (heroBadges[2]) setHtml(heroBadges[2], lang, '<b>人格底色：</b>INFJ / 高敏感 (HSP)');
    setText(document.querySelector('#hero .view-subpage-btn span:first-child'), lang, '阅读完整个人履历与研究背景');
    var heroCap = document.querySelectorAll('#hero .hero-caption span');
    if (heroCap[0]) setText(heroCap[0], lang, '独行远征 / 图 01');
    if (heroCap[1]) setText(heroCap[1], lang, '北纬 35.36° · 海拔 3,776m');

    // Act 2 Creed
    setText(document.querySelector('#the-creed .creed-badge-lakers span'), lang, '曼巴精神 · The Mamba Mentality');
    setText(document.querySelector('#the-creed .creed-mamba-spec span'), lang, '8 · 24 精神传承');
    var creedLines = document.querySelectorAll('#the-creed .creed-text-line');
    if (creedLines[0]) setText(creedLines[0], lang, '那些你迎着清晨早起、咬牙全力以赴的日子。');
    if (creedLines[1]) setText(creedLines[1], lang, '那些你披着深夜未眠、埋头默默打磨的日子。');
    if (creedLines[2]) setText(creedLines[2], lang, '还有那些精疲力竭、不想再练、几乎要停下却依然选择推着自己向前的时刻……');
    if (creedLines[3]) setHtml(creedLines[3], lang, '那些走过的路，本身就是<em>梦想所在</em>。');
    var kobeCap = document.querySelectorAll('#the-creed figcaption span');
    if (kobeCap[0]) setText(kobeCap[0], lang, 'BE KOBE · 明石海峡大桥暮色');
    if (kobeCap[1]) setText(kobeCap[1], lang, '日本 · 神户');
    setText(document.querySelector('#the-creed .tribute-author span'), lang, '科比·布莱恩特 Kobe Bryant (1978 – 2020)');
    setText(document.querySelector('#the-creed .tribute-subtext'), lang, '将其作为人生中静水深流的日常罗盘，也是时刻自省的警醒。');
    setText(document.querySelector('#the-creed .tribute-quote-gigi'), lang, '“当你觉得自己做不到的时候，想想康大。” — Gianna Bryant');

    // Act 3 Research
    setText(document.querySelector('#research .editorial-kicker'), lang, '核心科研');
    setText(document.querySelector('#research .peak-title'), lang, '弥合全球碳排放鸿沟');
    setText(
      document.querySelector('#research .peak-desc'),
      lang,
      '直面这个世纪最具挑战性的气候命题，光有愿景远远不够，更需要经得起检验的热力学诚实。从大气中的痕量分子捕集到行星尺度的剩余碳预算，我的研究将直接空气碳捕集（DAC）与工程负排放技术（E-NETs）锚定在真实的气象波动、全生命周期碳核算与多尺度可持续权衡之中。'
    );
    var engCards = document.querySelectorAll('#research .engineering-card');
    if (engCards[0]) {
      var m0 = engCards[0].querySelectorAll('.card-meta-bar span');
      if (m0[0]) setText(m0[0], lang, '01 / DAC 动态建模');
      if (m0[1]) setText(m0[1], lang, 'SA-TVSA 循环');
      setText(engCards[0].querySelector('.card-title'), lang, '时变气候驱动的直接空气碳捕集');
      setText(
        engCards[0].querySelector('.card-body'),
        lang,
        '构建热泵供能的蒸汽辅助真空变温吸附（SA-TVSA）动态模型，在时变气象边界下考察水-碳共吸附惩罚及西宁、成都、兰州、贵阳四类气候区的技术经济表现。'
      );
      var st0 = engCards[0].querySelectorAll('.flow-step-item');
      if (st0[0]) {
        setText(st0[0].querySelector('.flow-step-name'), lang, '吸附阶段');
        setText(st0[0].querySelector('div'), lang, '稀薄 CO₂ 与水汽共吸附');
      }
      if (st0[1]) {
        setText(st0[1].querySelector('.flow-step-name'), lang, '解吸阶段');
        setText(st0[1].querySelector('div'), lang, 'SA-TVSA 热摆脱附 ~100°C');
      }
      if (st0[2]) {
        setText(st0[2].querySelector('.flow-step-name'), lang, '净负效能');
        setText(st0[2].querySelector('div'), lang, '实现全链条净负碳移除');
      }
      setText(engCards[0].querySelector('.view-subpage-btn span:first-child'), lang, '查看动态 DAC 模型与系统流程');
    }
    if (engCards[1]) {
      var m1 = engCards[1].querySelectorAll('.card-meta-bar span');
      if (m1[0]) setText(m1[0], lang, '02 / 多尺度可持续性评价');
      if (m1[1]) setText(m1[1], lang, '五维度矩阵');
      setText(engCards[1].querySelector('.card-title'), lang, '工程负排放技术（E-NETs）多尺度评价');
      setText(
        engCards[1].querySelector('.card-body'),
        lang,
        '系统构建面向 DACCS、BECCS 与生物炭等工程负排放技术的多尺度可持续性评价框架，贯通微观单元机理、中观过程权衡与宏观社会生态边界的五个评估维度。'
      );
      var st1 = engCards[1].querySelectorAll('.flow-step-item');
      if (st1[0]) {
        setText(st1[0].querySelector('.flow-step-name'), lang, '热力学与 LCA');
        setText(st1[0].querySelector('div'), lang, '火用分析与摇篮到坟墓核查');
      }
      if (st1[1]) {
        setText(st1[1].querySelector('.flow-step-name'), lang, '生态能值 (EME)');
        setText(st1[1].querySelector('div'), lang, '生物圈做功与太阳能值折算');
      }
      if (st1[2]) {
        setText(st1[2].querySelector('.flow-step-name'), lang, 'S-LCA 与经济');
        setText(st1[2].querySelector('div'), lang, '社会接受度与减排平价成本');
      }
      setText(engCards[1].querySelector('.view-subpage-btn span:first-child'), lang, '查看多尺度评价框架与特征图');
    }

    setText(document.querySelector('#research .telemetry-title span:first-child'), lang, '热力学基准看板');
    var statRows = document.querySelectorAll('#research .stat-row .stat-label');
    if (statRows[0]) setText(statRows[0], lang, '当前所需直接捕集的大气环境 CO₂ 背景浓度基准。');
    if (statRows[1]) setText(statRows[1], lang, '基于物理机理的 TRNSYS 与 MATLAB SA-TVSA 瞬态耦合仿真。');
    if (statRows[2]) setText(statRows[2], lang, '区域温湿度实时剧烈波动下的非稳态热力学敏感性分析。');
    if (statRows[3]) setText(statRows[3], lang, '覆盖热力学、LCA、生态能值、社会 LCA 与技术经济学的综合矩阵。');
    setHtml(
      document.querySelector('#research .stat-formula-pill'),
      lang,
      '<b>系统核心守恒准则：</b><br>E<sub>net</sub> = CO₂<sub>封存量</sub> − CO₂<sub>全生命周期隐含排放</sub> &gt; 0'
    );

    // Act 4 Spectrum
    setText(document.querySelector('#spectrum .editorial-kicker'), lang, '博客与生活切片');
    setText(document.querySelector('#spectrum .spectrum-title'), lang, '实验室之外的多维世界。');
    setText(
      document.querySelector('#spectrum .spectrum-sub'),
      lang,
      '高度敏锐与专注热忱并存——运动、音乐、规则博弈与旷野独行如何持续反哺日常科研自律。'
    );
    var specZh = [
      { tag0: '维度 01', tag1: '结构与美学', title: '球鞋文化 (Sneakers)', desc: '不只是球鞋本身，更着迷于鞋型设计语言、配色背后的灵感故事、日常穿搭美学与沉淀其中的街头文化。', foot: 'Kobe Prelude Pack · 设计灵感 · 穿搭文化' },
      { tag0: '维度 02', tag1: '心流与专注', title: '篮球运动 (Basketball)', desc: '不止于球场上的奔跑与出手，更着迷于球员的传奇故事、竞技精神、战术博弈的精妙，以及观赏高水平比赛的纯粹震撼。', foot: '球员故事 · 曼巴精神 · 战术博弈' },
      { tag0: '维度 03', tag1: '纯粹共鸣', title: '摇滚音乐 (Rock Music)', desc: '模拟失真音色、强烈鼓点与电声力量，为安静深沉的理性思考提供情绪出口。', foot: 'Linkin Park · 现场失真 · 宣泄共鸣' },
      { tag0: '维度 04', tag1: '独行远望', title: '独行旅途 (Travel)', desc: '在异国街巷与陌生山川之间保持清醒与好奇，收集人文与自然交汇处的安静切片。', foot: '布罗莫火山 · 日出地平线' },
      { tag0: '维度 05', tag1: '规则博弈', title: '电子游戏 (Video Games)', desc: '沉浸在规则精密的虚拟世界中，体会叙事构建、复杂系统与高自由度探索的乐趣。', foot: '巫师 3 · 世界构建 · 沉浸体验' },
      { tag0: '维度 06', tag1: '荒野边缘', title: '旷野探险 (Adventure)', desc: '怀着好奇与敬畏走入峡谷溪流与瀑布秘境，在原生地貌的跋涉中感受笃定的耐力。', foot: '赛武瀑布 · 峡谷溯溪' }
    ];
    document.querySelectorAll('#spectrum .spectrum-item').forEach(function (card, idx) {
      var item = specZh[idx];
      if (!item) return;
      var spans = card.querySelectorAll('.spectrum-icon-tag span');
      if (spans[0]) setText(spans[0], lang, item.tag0);
      if (spans[1]) setText(spans[1], lang, item.tag1);
      setText(card.querySelector('.spectrum-item-title'), lang, item.title);
      setText(card.querySelector('.spectrum-item-desc'), lang, item.desc);
      setText(card.querySelector('.spectrum-item-footer'), lang, item.foot);
    });
    setText(document.querySelector('#spectrum .view-subpage-btn span:first-child'), lang, '在博客中浏览完整随笔与文章');
  }

  function applyAbout(lang) {
    setText(document.querySelector('.page-hero .page-kicker'), lang, '个人档案 · 四大支柱');
    setText(document.querySelector('.page-hero .page-title'), lang, '性格底色、科研与热爱');
    setText(document.querySelector('.page-hero .page-lead'), lang, '了解模型背后的我：高敏感认知特征、热力学系统严谨性、工程工具链以及下线后的精神世界。');

    var h2s = document.querySelectorAll('.prose h2');
    if (h2s[0]) setText(h2s[0], lang, '1. 个人简介与性格底色');
    if (h2s[1]) setText(h2s[1], lang, '2. 研究领域');
    if (h2s[2]) setText(h2s[2], lang, '3. 工程技能与科研工具链');

    var ps = document.querySelectorAll('.prose > p');
    if (ps[0]) setHtml(ps[0], lang, '你好，我是 <b>Jerome Lau（刘心宇）</b>，一个兼具 <b>高敏感（HSP）</b> 与 <b>INFJ</b> 人格的话痨。生活中我更偏爱在独处中恢复能量；过去我常常受困于性格与环境的错位，感到格格不入、陷入过度内耗。但或许正是在这个信息过载与高速发展的时代，这份特质反而让我能捕捉细腻的情感，沉下来做更深层的思考，去探索人与文化。');
    if (ps[1]) setText(ps[1], lang, '生活中，旅行与摇滚乐是我的灵丹妙药——它们让我真正迎接真实的自我，敞开心扉、打开双眼去感受世界、去交流、去共情。精神与健康上的富足是多少钱都换不来的财富，我希望能尽自己所能，不断提升自己，去帮助我能接触到的世界。');
    if (ps[2]) setHtml(ps[2], lang, '目前我是 <b>动力工程</b> 专业三年级研究生，主要研究方向为 <b>直接空气碳捕集（DAC）</b> 技术与全链条 <b>生命周期评价（LCA）</b>。');
    if (ps[3]) setText(ps[3], lang, '具体而言，我重点关注固体吸附式 DAC 系统在波动气象边界下的动态响应规律，以及当综合考量系统经济性与环境影响时的性能表现，例如严谨评估负排放技术真正的净碳移除效能。');
    if (ps[4]) setText(ps[4], lang, '日常用于碳核算、动态系统建模、数据处理与科研制图的软件栈：');

    setText(document.querySelector('.prose figcaption span:first-child'), lang, '日本京都 · 三千院（Sanzen-in） · 静思时刻');
    setText(document.querySelector('.prose figcaption span:last-child'), lang, '日本');

    var skTitles = document.querySelectorAll('.skills-cat-title');
    if (skTitles[0]) setText(skTitles[0], lang, '碳核算与系统建模');
    if (skTitles[1]) setText(skTitles[1], lang, '编程与空间数据可视化');
    if (skTitles[2]) setText(skTitles[2], lang, '工程仿真与通用工具');
    if (skTitles[3]) setText(skTitles[3], lang, '语言能力');
    var skItems = document.querySelectorAll('.skills-cat-items');
    if (skItems[3]) setText(skItems[3], lang, '中文（母语） · 英语（雅思 6.0 · 持续刷写提升中）');

    var sbTitles = document.querySelectorAll('.sidebar-title');
    if (sbTitles[0]) setText(sbTitles[0], lang, '关键信息');
    if (sbTitles[1]) setText(sbTitles[1], lang, '探索科研成果');
    var sbList = document.querySelectorAll('.sidebar-list li');
    if (sbList[0]) setHtml(sbList[0], lang, '<b>姓名：</b>Jerome Lau（刘心宇）');
    if (sbList[1]) setHtml(sbList[1], lang, '<b>性格原型：</b>INFJ · 高敏感 (HSP)');
    if (sbList[2]) setHtml(sbList[2], lang, '<b>专业方向：</b>动力工程（研三）');
    if (sbList[3]) setHtml(sbList[3], lang, '<b>研究领域：</b>DAC 与 LCA 系统建模');
    if (sbList[4]) setHtml(sbList[4], lang, '<b>语言：</b>中文、英语 (IELTS 6.0)');
    if (sbList[5]) setHtml(sbList[5], lang, '<b>当前状态：</b>E-NETs 可持续性评估与海外读博准备');
    setText(document.querySelector('aside .sidebar-card:last-child p'), lang, '查看同行评审期刊论文、国际会议报告与学术荣誉：');
    setText(document.querySelector('aside .sidebar-card:last-child a'), lang, '浏览已发表论文与项目 →');

    setText(document.querySelector('.interests-kicker'), lang, '支柱 04 · 实验室之外');
    setText(document.querySelector('.interests-title'), lang, '4. 兴趣与热爱');
    setText(document.querySelector('.interests-lead'), lang, '高强度的工程建模与思考，需要通过体能、声学摇滚、规则博弈与自然远行来持续充能。');
    setText(document.querySelector('.interests-quote-text'), lang, '“专注的信念同样贯穿于球场、山路与深夜桌前。”');

    var hobbyZh = [
      { badge: '文化与结构', title: '球鞋 (Sneakers)', desc: 'Kobe 3 Gigi —— 从鞋型设计、配色灵感与日常穿搭出发，品味每双球鞋背后沉淀的文化与故事。' },
      { badge: '节奏与驱动', title: '篮球 (Basketball)', desc: '不止于篮球运动本身，更着迷于球员的成长故事、曼巴精神、赛场战术打法与观赏巅峰对决的纯粹震撼。' },
      { badge: '声浪共鸣', title: '摇滚现场 (Rock Music)', desc: '黑胶唱片墙、失真吉他与驱动全场的贝斯线，用直接的声波情绪消解理性疲劳。' },
      { badge: '虚拟世界', title: '电子游戏 (Video Games)', desc: '宏大的开放世界叙事、鲜活的规则沙盒，以及在另一个世界里高自由度沉浸探索的乐趣。' },
      { badge: '旷野徒步', title: '火山探险 (Ijen)', desc: '凌晨徒步穿越东爪哇崎岖火山脊，在硫磺蓝火与碧绿火山湖畔感受地球尺度。' },
      { badge: '独行定力', title: '独行与宁静 (Nara)', desc: '奈良山间静谧亭台与林间小路，让高度敏感的雷达在自然秩序中重新落回平静。' },
      { badge: '雪场心流', title: '单板滑雪 (Snowboarding)', desc: '在清冽的山坡粉雪间换刃滑行——平衡感、速度与重力让所有背景噪音瞬间退场。' },
      { badge: '跃向边界', title: '极限蹦极 (Bungee Jumping)', desc: '站在高台边缘一跃而下，在直面本能恐惧的失重瞬间把犹豫化作纯粹的前冲动能。' }
    ];
    document.querySelectorAll('.hobby-vcard').forEach(function (card, idx) {
      var h = hobbyZh[idx];
      if (!h) return;
      setText(card.querySelector('.hobby-badge'), lang, h.badge);
      setText(card.querySelector('.hobby-vcard-title'), lang, h.title);
      setText(card.querySelector('.hobby-vcard-desc'), lang, h.desc);
    });
  }

  function applyProjects(lang) {
    setText(document.querySelector('.page-hero .page-kicker'), lang, '学术产出与科研贡献');
    setText(document.querySelector('.page-hero .page-title'), lang, '科研项目与论文成果');
    setText(document.querySelector('.page-hero .page-lead'), lang, '聚焦直接空气碳捕集工程与负排放技术可持续性评估的同行评审期刊论文、国际会议口头报告及所获学术奖励。');

    var secHeaders = document.querySelectorAll('.section-header-title');
    if (secHeaders[0]) setText(secHeaders[0], lang, '期刊发表论文 (Journal Publications)');
    if (secHeaders[1]) setText(secHeaders[1], lang, '学术会议报告 (Conferences)');
    if (secHeaders[2]) setText(secHeaders[2], lang, '荣誉与奖学金 (Honors & Awards)');

    var badges = document.querySelectorAll('.paper-type-badge');
    if (badges[0]) setText(badges[0], lang, '期刊论文 · 2026');
    if (badges[1]) setText(badges[1], lang, '期刊论文 · 2026');
    var kws = document.querySelectorAll('.paper-keywords');
    if (kws[0]) setText(kws[0], lang, '关键词：负排放技术 · 碳移除 · 碳捕集 · 生物炭 · 可持续性 · 综合评价');
    if (kws[1]) setText(kws[1], lang, '关键词：直接空气碳捕集 · 负排放技术 · 气象影响 · 动态模拟 · 技术经济评估');
    var sums = document.querySelectorAll('.paper-summary');
    if (sums[0]) setText(sums[0], lang, '系统梳理工程负排放技术（E-NETs，包含 DACCS、BECCS 与生物炭）在热力学、环境学、生态学、社会学与经济学 5 个维度的可持续性评价方法及指标体系，突破传统单一维度范式，建立适配微观、中观与宏观多尺度特征的综合评价新框架。');
    if (sums[1]) setText(sums[1], lang, '构建考虑气象波动的蒸汽辅助真空变温吸附（SA-TVSA）DAC 动态系统模型，选取西宁、成都、兰州和贵阳四个典型气候区进行案例评估。揭示干冷与低碳能源结构的协同机制：西宁达成最低 1,042.6 $/t CO₂ 捕集成本与 70.61% 碳捕集效率；而高湿高碳电网区域碳捕集效率转负，明确了按实际工况选址的必要性。');
    var btns = document.querySelectorAll('.paper-action-btn span:first-child');
    if (btns[0]) setText(btns[0], lang, '查看中英文摘要与多尺度评价图');
    if (btns[1]) setText(btns[1], lang, '查看中英文摘要与动态系统流程图');

    var timelines = document.querySelectorAll('.timeline-card');
    if (timelines[0]) {
      setText(timelines[0].querySelector('h4'), lang, '口头报告 · 第五届国际碳捕集科学与技术大会 (CCST)');
      setText(timelines[0].querySelector('p'), lang, '中国 · 广州 — 分享气候驱动下直接空气碳捕集（DAC）动态系统建模研究进展。');
    }
    if (timelines[1]) {
      setText(timelines[1].querySelector('h4'), lang, '奖学金 · 第五届智慧能源青年人才培育计划');
      setText(timelines[1].querySelector('p'), lang, '表彰在负排放能源系统领域展现出的严谨研究基础与前瞻探索。');
    }
    if (timelines[2]) {
      setText(timelines[2].querySelector('h4'), lang, '学业二等奖学金');
      setText(timelines[2].querySelector('p'), lang, '广东工业大学 (GDUT) · 动力工程研究生阶段学业成绩优异。');
    }
    if (timelines[3]) {
      setText(timelines[3].querySelector('h4'), lang, '学业一等奖学金');
      setText(timelines[3].querySelector('p'), lang, '仲恺农业工程学院 · 本科专业排名前列及科研潜质表彰。');
    }
  }

  function applyBlog(lang) {
    setText(document.querySelector('.page-hero .page-kicker'), lang, '文章更新与文化切片');
    setText(document.querySelector('.page-hero .page-title'), lang, '精选文章与随笔频率');
    setText(document.querySelector('.page-hero .page-lead'), lang, '记录工程实验室之外的思想频率：球鞋结构美学、篮球几何、摇滚现场以及在广阔天地里的独行观察。');

    var banner = document.querySelector('.page-hero .container > div:last-child');
    if (banner) {
      setText(banner.querySelector('.blog-banner-kicker'), lang, 'JeromeBlog · 完整文章库');
      setText(banner.querySelector('h3'), lang, '前往独立博客探索更多');
      setText(banner.querySelector('p'), lang, '想看更完整的长篇随笔、英文书评、旅途见闻与日常思考？欢迎直接进入我的独立博客，自由翻阅全部文章。');
      setText(banner.querySelector('a'), lang, '访问 JeromeBlog ↗');
    }

    var dispHead = document.querySelector('.dispatches-header');
    if (dispHead) {
      setText(dispHead.querySelector('.dispatches-heading'), lang, '最新发布文章直达');
      setText(dispHead.querySelector('.dispatches-all-link'), lang, '查看全量归档 ↗');
    }
    document.querySelectorAll('.dispatch-cta').forEach(function (el) {
      setText(el, lang, '阅读全文 ↗');
    });
    setText(document.querySelector('.section-divider-label'), lang, '文化频率 · 生活维度卡片');

    var cardZh = [
      { tag: '球鞋 · 街头文化', title: '球鞋文化', desc: '不只是球鞋本身，更聚焦鞋型设计、配色背后的灵感故事、日常穿搭美学与沉淀其中的街头文化。', meta: '主题 01 · 文化', cta: '浏览标签 ↗' },
      { tag: '思考 · 生活', title: '个人思考与生活阅历', desc: '记录成长转折点的诚实随笔——梳理内在边界、跳出零和评分，在日常阅历中沉淀清醒的自我认知。', meta: '主题 02 · 思辨', cta: '浏览标签 ↗' },
      { tag: '摇滚 · 声学现场', title: '模拟失真作为情绪的出口', desc: '高敏感大脑同样需要纯粹的声浪力量——从 Linkin Park、Coldplay 现场到大阪摇滚小酒吧的情绪共鸣。', meta: '主题 03 · 音乐', cta: '浏览标签 ↗' },
      { tag: '旅行 · 城市漫游', title: '漫步日本：从东京塔到富士山', desc: '在城市街巷、东京塔光影与不期而遇的温暖之间慢慢行走，记录人文与远方交汇处的真实切片。', meta: '主题 04 · 日本', cta: '浏览标签 ↗' },
      { tag: '学习 · 成长', title: '终身学习', desc: '读完 30 余本英文原版书、用工程化系统对抗完美主义，把好奇心与持续迭代练成一生的复利习惯。', meta: '主题 05 · 学习', cta: '浏览笔记 ↗' },
      { tag: '探索 · 边界', title: '探索世界 · Never Stop Exploring', desc: '走出熟悉边界，奔赴火山日出、跨洲新友与陌生旷野——把人生最宝贵的回忆留在探索的路上。', meta: '主题 06 · 探索', cta: '浏览标签 ↗' }
    ];
    document.querySelectorAll('.blog-grid .blog-card').forEach(function (card, idx) {
      var c = cardZh[idx];
      if (!c) return;
      setText(card.querySelector('.blog-category-tag'), lang, c.tag);
      setText(card.querySelector('.blog-card-title'), lang, c.title);
      setText(card.querySelector('.blog-card-excerpt'), lang, c.desc);
      setText(card.querySelector('.blog-card-meta span'), lang, c.meta);
      setText(card.querySelector('.blog-card-meta a'), lang, c.cta);
    });
  }

  function applyContactOrConnect(lang) {
    setText(document.querySelector('.contact-hero-title'), lang, '联系我 (Contact)');
    setText(
      document.querySelector('.contact-hero-desc'),
      lang,
      '非常欢迎与我交流！无论是负排放工程与动态 DAC 建模方面的学术探讨、对我文章与读书笔记的反馈、系统思维与心理学共鸣，还是单纯想聊聊篮球、摇滚音乐与独行旅行——我都乐于倾听。科研工作期间我通常会保持深度专注，但每一封来信都会认真阅读并尽快回复。'
    );
    setText(document.querySelector('.channels-kicker'), lang, '直连渠道 · 官方社交矩阵');
    setText(document.querySelector('.channels-heading'), lang, '跨平台找到我');

    var chZh = [
      { title: '电子邮箱 (Email)', desc: '学术联系、会议邀请、研究合作与长信交流的首选渠道。' },
      { title: '领英 (LinkedIn)', desc: '教育背景、动力工程科研轨迹与正式学术动态更新。' },
      { title: 'GitHub', desc: '系统仿真脚本、数据处理代码与个人开源网站仓库。' },
      { title: 'Instagram', desc: '影像日志、高山徒步切片、科比球鞋与旅途随拍。' },
      { title: 'YouTube', desc: '日常旅途影像片段、原声吉他练习与个人视频剪辑。' },
      { title: 'Reddit', desc: '英文社区讨论、科技观察、球鞋论坛与话题交流。' }
    ];
    document.querySelectorAll('.channels-grid .channel-card').forEach(function (card, idx) {
      var c = chZh[idx];
      if (!c) return;
      setText(card.querySelector('.channel-title'), lang, c.title);
      setText(card.querySelector('.channel-desc'), lang, c.desc);
    });

    var formBox = document.querySelector('.form-wrapper-box');
    if (formBox) {
      setText(formBox.querySelector('.form-main-title'), lang, '有问题或想交流吗？');
      setText(formBox.querySelector('.form-main-subtitle'), lang, '无论是科研合作、学术讨论或观点交流，都可以通过下方表单联系刘心宇（Jerome Lau）。');
      var sel = formBox.querySelector('select');
      if (sel && sel.options.length >= 6) {
        setText(sel.options[0], lang, '联系事由*');
        setText(sel.options[1], lang, '学术研究与净负排放技术探讨');
        setText(sel.options[2], lang, '直接空气碳捕集 (DAC) 与 LCA 科研合作');
        setText(sel.options[3], lang, '专栏文章与主题讨论 (INFJ / 曼巴精神 / 系统思考)');
        setText(sel.options[4], lang, '问候与个人思想交流');
        setText(sel.options[5], lang, '其他事宜');
      }
      var inputs = formBox.querySelectorAll('.form-control-input');
      if (inputs[0]) setPlaceholder(inputs[0], lang, '名字 (First Name)*');
      if (inputs[1]) setPlaceholder(inputs[1], lang, '姓氏 (Last Name)');
      if (inputs[2]) setPlaceholder(inputs[2], lang, '电子邮箱 (Email Address)*');
      if (inputs[3]) setPlaceholder(inputs[3], lang, '邮件主题 (Subject)*');
      setPlaceholder(formBox.querySelector('.form-control-textarea'), lang, '请填写具体留言内容*');
      var cbs = formBox.querySelectorAll('.form-checkbox-label span');
      if (cbs[0]) setText(cbs[0], lang, '是的，有重要科研/网站动态时可以通过邮件通知我。');
      if (cbs[1]) setText(cbs[1], lang, '同时订阅 Jerome 的读书思考与精选随笔更新。');
      setText(formBox.querySelector('.form-disclaimer'), lang, '你可以随时退订上述任何邮件沟通。');
      setText(formBox.querySelector('#btnSendText, .btn-send-lakers span'), lang, '发送留言');
    }
  }

  function applyPaperPage(lang, isNets) {
    var statusBadge = document.querySelector('.badge-status');
    if (statusBadge) setText(statusBadge, lang, '同行评审 · 已发表');
    var kRow = document.querySelector('.section-kicker');
    if (kRow) setText(kRow, lang, isNets ? '多尺度评估层级 · 核心机理图' : '核心系统构架 · 研究方法流程图');
    var citeTitle = document.querySelector('.citation-title');
    if (citeTitle) setText(citeTitle, lang, isNets ? '引用格式 / Citation (BibTeX)' : '引用格式 / Citation (BibTeX)');
  }

  function applySiteLanguage(lang) {
    currentLang = lang === 'zh' ? 'zh' : 'en';
    var page = getPageName();
    document.documentElement.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
    persistLang(currentLang);
    applyChrome(currentLang, page);

    if (page === 'index.html') applyIndex(currentLang);
    else if (page === 'about.html') applyAbout(currentLang);
    else if (page === 'projects.html') applyProjects(currentLang);
    else if (page === 'blog.html') applyBlog(currentLang);
    else if (page === 'contact.html' || page === 'connect.html') applyContactOrConnect(currentLang);
    else if (page === 'project-paper-dac-dynamic.html') applyPaperPage(currentLang, false);
    else if (page === 'project-paper-nets-sustainability.html') applyPaperPage(currentLang, true);

    try {
      window.dispatchEvent(new CustomEvent('jerome:langchange', { detail: { lang: currentLang } }));
    } catch (e) {}
  }

  function bindControls() {
    document.querySelectorAll('[data-lang-toggle], #topicLangToggle, #mobileTopicLangToggle').forEach(function (btn) {
      if (btn.dataset.i18nBound) return;
      btn.dataset.i18nBound = '1';
      btn.addEventListener('click', function () {
        var next = global.JeromeI18n.getLang() === 'en' ? 'zh' : 'en';
        applySiteLanguage(next);
      });
    });
  }

  var currentLang = getInitialLang();

  global.JeromeI18n = {
    getLang: function () { return currentLang; },
    setLang: function (next) {
      applySiteLanguage(next);
    }
  };

  function rewriteLocCcBlogLinks() {
    if (!window.location || !/\.loc\.cc$/i.test(window.location.hostname || '')) return;
    var vercelOriginRe = /^https?:\/\/(?:jerome824|notionnext-website)\.vercel\.app/i;
    document.querySelectorAll('a[href]').forEach(function (a) {
      var raw = a.getAttribute('href') || '';
      if (vercelOriginRe.test(raw)) {
        a.setAttribute('href', raw.replace(vercelOriginRe, 'https://blog.jeromelau.loc.cc'));
      }
    });
    document.querySelectorAll('img[src]').forEach(function (img) {
      var raw = img.getAttribute('src') || '';
      if (vercelOriginRe.test(raw)) {
        img.setAttribute('src', raw.replace(vercelOriginRe, 'https://blog.jeromelau.loc.cc'));
      }
    });
  }

  function boot() {
    rewriteLocCcBlogLinks();
    bindControls();
    currentLang = getInitialLang();
    if (currentLang === 'zh' || getPageName() !== 'topics.html') {
      applySiteLanguage(currentLang);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window);
