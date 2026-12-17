/* ============================================================================
   Jerome Lau Personal Website — Unified Global Site & Blog Search
   Attaches live bilingual dropdown search + Enter navigation to .nav-search-input
   across every page, blending curated site sections with synced Notion posts.
   ============================================================================ */
(function (global) {
  'use strict';

  var SITE_INDEX = [
    {
      href: 'index.html',
      badgeEn: 'Home',
      badgeZh: '首页',
      titleEn: 'Home · The Long Arc & Overview',
      titleZh: '首页 · 漫漫长途与个人总览',
      subEn: 'Power engineering, DAC/LCA focus, INFJ/HSP lens, and life slices.',
      subZh: '直接空气碳捕集研究、高敏感 INFJ 观察与多元生活切片。',
      kw: 'home index overview jerome lau keep going on 首页 总览 刘心宇 漫漫长途'
    },
    {
      href: 'index.html#the-creed',
      badgeEn: 'Section',
      badgeZh: '首页区块',
      titleEn: 'The Mamba Mentality · Daily Creed',
      titleZh: '曼巴精神 · 精神信条与自我警醒',
      subEn: 'Kobe Bryant Lakers #8/#24 inspiration and quiet daily discipline.',
      subZh: '科比 8·24 精神传承，凌晨早起、深夜打磨与日常自省的坐标。',
      kw: 'kobe mamba lakers creed 8 24 discipline 科比 曼巴 湖人 信条 精神'
    },
    {
      href: 'index.html#research',
      badgeEn: 'Research',
      badgeZh: '科研总览',
      titleEn: 'Core Research · DAC & Carbon Removal',
      titleZh: '核心科研 · 直接空气碳捕集与净排放评价',
      subEn: 'SA-TVSA dynamic modeling, E-NETs multi-scale sustainability framework.',
      subZh: '固体吸附式 DAC 动态响应与多尺度可持续性评价体系。',
      kw: 'research dac lca carbon capture nets 科研 核心研究 碳捕集 负排放'
    },
    {
      href: 'about.html',
      badgeEn: 'About',
      badgeZh: '关于我',
      titleEn: 'About Jerome Lau · Character, Field & Toolkit',
      titleZh: '关于刘心宇 · 性格底色、研究领域与工程技能',
      subEn: 'HSP / INFJ intro, GDUT Power Engineering, SimaPro, OpenLCA, MATLAB, Python, TRNSYS.',
      subZh: '高敏感 INFJ 自述、广东工业大学动力工程、SimaPro/OpenLCA/TRNSYS/Python/MATLAB/QGIS 工具链。',
      kw: 'about bio infj hsp sanzen-in kyoto gdut simapro openlca e-footprint python matlab qgis trnsys cad creo origin ielts 关于 简介 高敏感 三千院 广工 雅思 技能'
    },
    {
      href: 'about.html#interests',
      badgeEn: 'Lifestyle',
      badgeZh: '兴趣热爱',
      titleEn: 'Interests & Passions · 8 Life Slices',
      titleZh: '兴趣与热爱 · 球鞋、篮球、摇滚与远行',
      subEn: 'Kobe 3 Gigi, 2010 Lakers, Linkin Park rock, Witcher 3, GTA 6, Ijen, Nara, Snowboarding, Bungee.',
      subZh: '球鞋文化、湖人冠军、摇滚现场、巫师3、GTA6、伊真火山、奈良独行、单板滑雪与蹦极。',
      kw: 'interests hobbies sneakers kobe 3 gigi prelude basketball lakers 2010 rock music linkin park video games witcher 3 gta6 ijen nara snowboarding bungee jumping 兴趣 热爱 球鞋 篮球 摇滚 游戏 滑雪 蹦极'
    },
    {
      href: 'projects.html',
      badgeEn: 'Projects',
      badgeZh: '学术产出',
      titleEn: 'Research & Projects · Papers, Talks & Awards',
      titleZh: '科研项目与论文 · 期刊论文、会议口头报告与奖学金',
      subEn: 'CJEE & Clean Coal Technology papers, 5th CCST Guangzhou oral presentation, scholarships.',
      subZh: '《环境工程学报》与《洁净煤技术》期刊论文、CCST 广州口头报告与智慧能源奖学金。',
      kw: 'projects papers publications conferences honors scholarships ccst guangzhou smart energy gdut zkae 论文 项目 学术 会议 奖学金'
    },
    {
      href: 'project-paper-nets-sustainability.html',
      badgeEn: 'Paper 01',
      badgeZh: '论文 01',
      titleEn: 'Sustainability Assessment of Engineered NETs (CJEE, 2026)',
      titleZh: '工程负排放技术可持续性评价方法与指标（环境工程学报 2026）',
      subEn: '5-dimensional multi-scale framework covering DACCS, BECCS, and Biochar. DOI: 10.12030/j.cjee.202606022.',
      subZh: '覆盖热力学、环境、生态、社会与经济五维度的 E-NETs 多尺度综合评价新框架。',
      kw: 'nets negative emission technologies beccs biochar sustainability cjee 10.12030/j.cjee.202606022 环境工程学报 负排放 可持续性 生物炭 论文'
    },
    {
      href: 'project-paper-dac-dynamic.html',
      badgeEn: 'Paper 02',
      badgeZh: '论文 02',
      titleEn: 'SA-TVSA DAC Dynamic Modeling & TEA (Clean Coal Tech, 2026)',
      titleZh: '时变气候驱动 DAC 动态建模及技术经济性分析（洁净煤技术 2026）',
      subEn: 'TRNSYS/MATLAB simulation across Xining, Chengdu, Lanzhou & Guiyang (1,042.6 USD/t CO2 in Xining).',
      subZh: '基于西宁、成都、兰州、贵阳四季气象数据的 SA-TVSA 动态模拟与净碳移除评估。',
      kw: 'dac direct air capture sa-tvsa trnsys matlab xining chengdu lanzhou guiyang clean coal technology 洁净煤技术 西宁 成都 兰州 贵阳 动态建模 技术经济'
    },
    {
      href: 'topics.html',
      badgeEn: 'Topics',
      badgeZh: '9 大专栏',
      titleEn: 'Topics & Insights · 9 Curated Columns',
      titleZh: '主题专栏 · 9 大核心方向与实时博客归档',
      subEn: 'Books, Travel, Psychology, Thoughts, Music & Sports, Learning, Research, Economy, Health.',
      subZh: '读书、旅行、心理学、思考、音乐运动、终身学习、科研、经济认知与身心健康。',
      kw: 'topics columns insights 9 主题 专栏 索引'
    },
    {
      href: 'topics.html#topic-01',
      badgeEn: 'Topic 01',
      badgeZh: '主题 01',
      titleEn: 'Topic 01 · Books & Deep Reading',
      titleZh: '主题 01 · 读书与英文原版精读',
      subEn: '30+ English books: Mindset, Atomic Habits, Lean Learning, Rich Dad, Lucifer Effect.',
      subZh: '精读 30 余本英文原版书：终身成长、原子习惯、精益学习、富爸爸与路西法效应。',
      kw: 'books reading mindset atomic habits lean learning lucifer effect 读书 看书 书单 阅读'
    },
    {
      href: 'topics.html#topic-02',
      badgeEn: 'Topic 02',
      badgeZh: '主题 02',
      titleEn: 'Topic 02 · Travel & Encounters Along the Way',
      titleZh: '主题 02 · 旅行与旅途中遇见的温暖',
      subEn: 'Coldplay Singapore first trip, Mount Bromo sunrise, Sewu waterfall, Japan Lake Biwa & Tokyo Tower.',
      subZh: '第一次出国去新加坡看 Coldplay、布罗莫火山、赛武瀑布、日本琵琶湖山顶与旅途挚友。',
      kw: 'travel bromo sewu singapore coldplay japan kyoto tokyo biwa lake bekobe 旅行 旅游 新加坡 布罗莫 赛武 琵琶湖 东京塔 朋友'
    },
    {
      href: 'topics.html#topic-03',
      badgeEn: 'Topic 03',
      badgeZh: '主题 03',
      titleEn: 'Topic 03 · Psychology, HSP & INFJ',
      titleZh: '主题 03 · 心理学、高敏感与 INFJ 认知',
      subEn: 'High Sensitivity as a Gift, Courage to Be Disliked, boundaries and empathy.',
      subZh: '高敏感天赋、被讨厌的勇气、情绪边界、社会心理学与共情深度。',
      kw: 'psychology hsp infj highly sensitive courage to be disliked adler 心理 心理学 高敏感 共情'
    },
    {
      href: 'topics.html#topic-04',
      badgeEn: 'Topic 04',
      badgeZh: '主题 04',
      titleEn: 'Topic 04 · Personal Thoughts & Reflections',
      titleZh: '主题 04 · 个人思考与精神成长随笔',
      subEn: 'Leaving noise behind, Beyond KPIs of Life, Permission to Be Human.',
      subZh: '告别噪音、走出零和内耗、允许自己做真实的人。',
      kw: 'thoughts essays reflections kpis permission to be human 思考 随笔 感悟 人生'
    },
    {
      href: 'topics.html#topic-05',
      badgeEn: 'Topic 05',
      badgeZh: '主题 05',
      titleEn: 'Topic 05 · Music, Basketball & Swimming',
      titleZh: '主题 05 · 音乐现场、篮球与游泳',
      subEn: 'Linkin Park, Coldplay, Lakers basketball spirit, swimming & upcoming music festivals.',
      subZh: 'Linkin Park 摇滚、Coldplay 演唱会、篮球战术精神、游泳与音乐现场。',
      kw: 'music sports linkin park coldplay basketball swimming festival 音乐 运动 摇滚 篮球 游泳 演唱会'
    },
    {
      href: 'topics.html#topic-06',
      badgeEn: 'Topic 06',
      badgeZh: '主题 06',
      titleEn: 'Topic 06 · Lifelong Learning & IELTS Prep',
      titleZh: '主题 06 · 终身学习与雅思公开复盘',
      subEn: 'IELTS Writing Task 2 system, Storytelling with Data, CET-4/6 & deliberate practice.',
      subZh: '雅思 Task 2 方法论、数据可视化表达、四六级复盘与刻意练习。',
      kw: 'learning ielts task2 storytelling data cet4 cet6 study 学习 雅思 英语 终身学习'
    },
    {
      href: 'topics.html#topic-07',
      badgeEn: 'Topic 07',
      badgeZh: '主题 07',
      titleEn: 'Topic 07 · Research & Systems Engineering',
      titleZh: '主题 07 · 碳捕集科研与学术研讨反思',
      subEn: 'DAC thermodynamic boundaries, academic seminars (Titans and Funnels).',
      subZh: 'DAC 系统工程思考与学术研讨会记录。',
      kw: 'topic 07 research dac seminar titans funnels 科研 学术研讨'
    },
    {
      href: 'topics.html#topic-08',
      badgeEn: 'Topic 08',
      badgeZh: '主题 08',
      titleEn: 'Topic 08 · Economy, Value & Wealth Philosophy',
      titleZh: '主题 08 · 经济思维、金钱心理学与人生体验',
      subEn: 'The Psychology of Money, Die With Zero, The Unfair Advantage, Rich Dad Poor Dad.',
      subZh: '《金钱心理学》、《Die With Zero》、《不公平优势》与复利视角。',
      kw: 'economy finance money unfair advantage rich dad die with zero psychology of money 经济 金钱 理财 财富 心理学'
    },
    {
      href: 'topics.html#topic-09',
      badgeEn: 'Topic 09',
      badgeZh: '主题 09',
      titleEn: 'Topic 09 · Health, Sleep & Mind-Body Balance',
      titleZh: '主题 09 · 身心健康、正念冥想与科学作息',
      subEn: 'Stoic meditation, sleep & physical vitality as the foundation of deep focus.',
      subZh: '正念冥想、睡眠与体能管理——长期高强度思考的底层支柱。',
      kw: 'health meditation sleep fitness mind body 健康 冥想 睡眠 体能'
    },
    {
      href: 'blog.html',
      badgeEn: 'Blog Page',
      badgeZh: '博客总览',
      titleEn: 'Blog & Curated Frequencies',
      titleZh: '精选文章与随笔频率总览',
      subEn: 'Latest synced Notion dispatches + 6 thematic entry cards to JeromeBlog.',
      subZh: '实时同步最新 6 篇博客文章与 6 张文化维度入口卡片。',
      kw: 'blog frequencies dispatches articles notions 博客 文章 随笔 精选'
    },
    {
      href: 'https://jerome824.vercel.app/',
      locCcHref: 'https://blog.jeromelau.loc.cc/',
      external: true,
      badgeEn: 'Blog Site',
      badgeZh: '独立博客',
      titleEn: 'JeromeBlog · Full NotionNext Archive',
      titleZh: 'JeromeBlog · Notion 独立博客全文库',
      subEn: 'Read all 76+ full-length essays, reading notes, and travel dispatches.',
      subZh: '直接进入独立博客阅读全部 76+ 篇长文、读书笔记与旅途见闻。',
      kw: 'jeromeblog notionnext full archive 独立博客 全文 博客网站'
    },
    {
      href: 'contact.html',
      badgeEn: 'Contact',
      badgeZh: '联系交流',
      titleEn: 'Contact Jerome Lau · Email & Social Channels',
      titleZh: '联系刘心宇 · 邮箱与全平台直达',
      subEn: 'Email contact@jeromelau.loc.cc, inquiry form, LinkedIn, GitHub, Instagram, YouTube, Reddit.',
      subZh: '联系邮箱 contact@jeromelau.loc.cc、在线留言表单以及全社交平台入口。',
      kw: 'contact connect email contact@jeromelau.loc.cc form github linkedin instagram youtube reddit 联系 邮箱 表单 社交'
    }
  ];

  var cachedBlogItems = [];
  var blogFetchStarted = false;

  function isZh() {
    if (global.JeromeI18n && typeof global.JeromeI18n.getLang === 'function') {
      return global.JeromeI18n.getLang() === 'zh';
    }
    return document.documentElement.lang === 'zh-CN';
  }

  function isLocCcHost() {
    return Boolean(global.location && /\.loc\.cc$/i.test(global.location.hostname || ''));
  }

  function resolveItemHref(item) {
    if (isLocCcHost() && item.locCcHref) return item.locCcHref;
    return item.href;
  }

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function ensureBlogPostsLoaded(onLoaded) {
    if (blogFetchStarted) return;
    if (!global.JeromeBlogSync || typeof global.JeromeBlogSync.fetchPosts !== 'function') return;
    blogFetchStarted = true;
    global.JeromeBlogSync.fetchPosts({ limit: 200 })
      .then(function (res) {
        var posts = res && res.payload && Array.isArray(res.payload.posts) ? res.payload.posts : [];
        cachedBlogItems = posts.map(function (p) {
          var tagsZh = Array.isArray(p.tags) ? p.tags.join(' ') : '';
          var tagsEn = Array.isArray(p.tagsEn) ? p.tagsEn.join(' ') : '';
          return {
            href: global.JeromeBlogSync.safePostUrl(p.url || p.slug),
            external: true,
            isBlogPost: true,
            badgeEn: p.categoryEn || 'Blog',
            badgeZh: p.category || '博客',
            titleEn: p.title || '',
            titleZh: p.title || '',
            subEn: (p.date ? p.date + ' · ' : '') + (p.summary || tagsEn),
            subZh: (p.date ? p.date + ' · ' : '') + (p.summary || tagsZh),
            kw: [p.title, p.category, p.categoryEn, tagsZh, tagsEn, p.summary].filter(Boolean).join(' ').toLowerCase()
          };
        });
        if (typeof onLoaded === 'function') onLoaded();
      })
      .catch(function () {
        // Offline or network error: gracefully keep local site search results
      });
  }

  function scoreItem(item, tokens) {
    var title = ((item.titleEn || '') + ' ' + (item.titleZh || '')).toLowerCase();
    var kw = ((item.kw || '') + ' ' + (item.subEn || '') + ' ' + (item.subZh || '')).toLowerCase();
    var score = 0;
    for (var i = 0; i < tokens.length; i++) {
      var tok = tokens[i];
      if (title.indexOf(tok) !== -1) {
        score += 10;
      } else if (kw.indexOf(tok) !== -1) {
        score += 4;
      } else {
        return 0;
      }
    }
    return score;
  }

  function searchItems(query) {
    var q = String(query || '').trim().toLowerCase();
    if (!q) {
      return {
        site: [SITE_INDEX[1], SITE_INDEX[3], SITE_INDEX[5], SITE_INDEX[8], SITE_INDEX[20]],
        blog: cachedBlogItems.slice(0, 3),
        emptyQuery: true
      };
    }

    var tokens = q.split(/\s+/).filter(Boolean);
    var siteHits = [];
    for (var i = 0; i < SITE_INDEX.length; i++) {
      var s = scoreItem(SITE_INDEX[i], tokens);
      if (s > 0) siteHits.push({ item: SITE_INDEX[i], score: s });
    }
    siteHits.sort(function (a, b) { return b.score - a.score; });

    var blogHits = [];
    for (var j = 0; j < cachedBlogItems.length; j++) {
      var bs = scoreItem(cachedBlogItems[j], tokens);
      if (bs > 0) blogHits.push({ item: cachedBlogItems[j], score: bs });
    }
    blogHits.sort(function (a, b) { return b.score - a.score; });

    return {
      site: siteHits.slice(0, 6).map(function (x) { return x.item; }),
      blog: blogHits.slice(0, 5).map(function (x) { return x.item; }),
      emptyQuery: false
    };
  }

  function navigateToItem(item) {
    var href = resolveItemHref(item);
    if (!href) return;
    if (item.external) {
      global.open(href, '_blank', 'noopener,noreferrer');
      return;
    }
    var parts = href.split('#');
    var currentFile = (global.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    var targetFile = (parts[0] || 'index.html').toLowerCase();
    var samePage = currentFile === targetFile || (currentFile === '' && targetFile === 'index.html');
    if (samePage && parts[1]) {
      var el = document.getElementById(parts[1]);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    global.location.href = href;
  }

  function setupWrap(wrap) {
    var input = wrap.querySelector('.nav-search-input');
    if (!input || input.dataset.siteSearchBound) return;
    input.dataset.siteSearchBound = '1';

    var dropdown = document.createElement('div');
    dropdown.className = 'site-search-dropdown';
    dropdown.setAttribute('role', 'listbox');
    wrap.appendChild(dropdown);

    var activeIndex = -1;
    var renderedItems = [];

    function setActive(idx) {
      var nodes = dropdown.querySelectorAll('.site-search-item');
      if (!nodes.length) {
        activeIndex = -1;
        return;
      }
      if (idx < 0) idx = nodes.length - 1;
      if (idx >= nodes.length) idx = 0;
      activeIndex = idx;
      nodes.forEach(function (n, i) {
        n.classList.toggle('is-active', i === activeIndex);
        n.setAttribute('aria-selected', i === activeIndex ? 'true' : 'false');
      });
    }

    function render(query) {
      var zh = isZh();
      var res = searchItems(query);
      renderedItems = [];
      activeIndex = -1;

      var html = '';
      if (res.site.length > 0) {
        html += '<div class="site-search-group-label">' +
          escapeHtml(res.emptyQuery ? (zh ? '快捷导航' : 'Quick Jump') : (zh ? '站内页面与科研' : 'Site Pages & Research')) +
          '</div>';
        res.site.forEach(function (item) {
          var idx = renderedItems.length;
          renderedItems.push(item);
          html += '<a href="' + escapeHtml(resolveItemHref(item)) + '"' +
            (item.external ? ' target="_blank" rel="noopener noreferrer"' : '') +
            ' class="site-search-item" role="option" data-search-idx="' + idx + '">' +
            '<div class="site-search-item-head">' +
              '<span class="site-search-item-title">' + escapeHtml(zh ? item.titleZh : item.titleEn) + '</span>' +
              '<span class="site-search-item-badge">' + escapeHtml(zh ? item.badgeZh : item.badgeEn) + '</span>' +
            '</div>' +
            '<div class="site-search-item-sub">' + escapeHtml(zh ? item.subZh : item.subEn) + '</div>' +
          '</a>';
        });
      }

      if (res.blog.length > 0) {
        html += '<div class="site-search-group-label">' +
          escapeHtml(res.emptyQuery ? (zh ? '最新博客随笔' : 'Recent Blog Posts') : (zh ? '独立博客文章' : 'Blog Dispatches')) +
          '</div>';
        res.blog.forEach(function (item) {
          var idx = renderedItems.length;
          renderedItems.push(item);
          html += '<a href="' + escapeHtml(resolveItemHref(item)) + '" target="_blank" rel="noopener noreferrer"' +
            ' class="site-search-item" role="option" data-search-idx="' + idx + '">' +
            '<div class="site-search-item-head">' +
              '<span class="site-search-item-title">' + escapeHtml(item.titleEn) + '</span>' +
              '<span class="site-search-item-badge">' + escapeHtml(zh ? item.badgeZh : item.badgeEn) + '</span>' +
            '</div>' +
            '<div class="site-search-item-sub">' + escapeHtml(zh ? item.subZh : item.subEn) + '</div>' +
          '</a>';
        });
      }

      if (!renderedItems.length) {
        html = '<div class="site-search-empty">' +
          escapeHtml(zh
            ? '暂未匹配到相关内容，试试搜索：DAC、科比、INFJ、Coldplay、论文 或 博客'
            : 'No matching results. Try "DAC", "Kobe", "INFJ", "Paper", or "Coldplay".') +
          '</div>';
      }

      dropdown.innerHTML = html;
      dropdown.classList.add('is-open');
    }

    function close() {
      dropdown.classList.remove('is-open');
      activeIndex = -1;
    }

    input.setAttribute('autocomplete', 'off');
    input.setAttribute('aria-label', 'Search site and blog');

    input.addEventListener('focus', function () {
      ensureBlogPostsLoaded(function () {
        if (dropdown.classList.contains('is-open')) {
          render(input.value);
        }
      });
      render(input.value);
    });

    input.addEventListener('input', function () {
      ensureBlogPostsLoaded(function () {
        if (dropdown.classList.contains('is-open')) {
          render(input.value);
        }
      });
      render(input.value);
    });

    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (!dropdown.classList.contains('is-open')) render(input.value);
        setActive(activeIndex + 1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (!dropdown.classList.contains('is-open')) render(input.value);
        setActive(activeIndex - 1);
      } else if (e.key === 'Escape') {
        close();
        input.blur();
      } else if (e.key === 'Enter') {
        if (!renderedItems.length) render(input.value);
        var chosen = activeIndex >= 0 ? renderedItems[activeIndex] : renderedItems[0];
        if (chosen) {
          e.preventDefault();
          close();
          navigateToItem(chosen);
        }
      }
    });

    dropdown.addEventListener('click', function (e) {
      var link = e.target.closest('.site-search-item');
      if (!link) return;
      var idx = Number(link.getAttribute('data-search-idx'));
      var item = renderedItems[idx];
      if (!item) return;
      if (!item.external) {
        e.preventDefault();
        close();
        navigateToItem(item);
      } else {
        close();
      }
    });

    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target)) {
        close();
      }
    });

    global.addEventListener('jerome:langchange', function () {
      if (dropdown.classList.contains('is-open')) {
        render(input.value);
      }
    });
  }

  function init() {
    document.querySelectorAll('.nav-search-wrap').forEach(setupWrap);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
