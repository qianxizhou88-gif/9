import React, { useCallback, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Boxes,
  Camera,
  ChevronDown,
  Gamepad2,
  Headphones,
  Layers3,
  Mail,
  MessageCircle,
  MousePointer2,
  Palette,
  Phone,
  Sparkles,
  Target,
  Zap
} from 'lucide-react';

const h = React.createElement;
const projectImage = './assets/portfolio-35.jpg';
const profileImage = './assets/profile-photo.png';
const heroVideo = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260616_212935_bbf608da-62d1-4f25-9be4-c346e4d09cc8.mp4';

const metrics = [
  { value: '20+', label: '品牌视觉项目' },
  { value: '4年+', label: '电商设计经验' },
  { value: '12+', label: '主图 / 详情页体系' },
  { value: '3C / 美妆 / 食品', label: '多品类视觉覆盖' }
];

const projects = [
  { title: 'Amazon 蓝牙音频视觉体系', tag: '详情页 / A+ 页面 / 场景合成', image: projectImage, accent: '冷光科技' },
  { title: '食品饮品电商长图设计', tag: '活动页 / 信息架构 / 转化设计', image: projectImage, accent: '清爽增长' },
  { title: '数码配件产品表现', tag: '产品精修 / 卖点拆解 / 视觉规范', image: projectImage, accent: '质感塑造' }
];

const strengths = [
  { icon: Target, title: '转化导向的视觉策略', text: '从用户搜索、浏览、比较到下单路径拆解信息层级，让画面服务于点击率与购买决策。' },
  { icon: Layers3, title: '详情页信息架构', text: '将参数、功能、使用场景和信任背书整合成清晰叙事，减少用户理解成本。' },
  { icon: Palette, title: '产品质感与风格控制', text: '根据品类属性建立光影、材质、色彩和构图规则，保持高级、克制且稳定的品牌感。' },
  { icon: Boxes, title: '多平台设计适配', text: '熟悉 Amazon、独立站、社媒投放和国内电商视觉需求，能快速完成多尺寸延展。' }
];

function Icon(Component, size = 20) {
  return h(Component, { size, 'aria-hidden': true, strokeWidth: 1.7 });
}

function parseHSL(hslStr) {
  const match = hslStr.match(/([\d.]+)\s*([\d.]+)%?\s*([\d.]+)%?/);
  if (!match) return { h: 195, s: 92, l: 70 };
  return { h: parseFloat(match[1]), s: parseFloat(match[2]), l: parseFloat(match[3]) };
}

function buildGlowVars(glowColor, intensity) {
  const { h: hue, s, l } = parseHSL(glowColor);
  const base = hue + 'deg ' + s + '% ' + l + '%';
  const opacities = [100, 60, 50, 40, 30, 20, 10];
  const keys = ['', '-60', '-50', '-40', '-30', '-20', '-10'];
  const vars = {};
  for (let i = 0; i < opacities.length; i += 1) {
    vars['--glow-color' + keys[i]] = 'hsl(' + base + ' / ' + Math.min(opacities[i] * intensity, 100) + '%)';
  }
  return vars;
}

const gradientPositions = ['80% 55%', '69% 34%', '8% 6%', '41% 38%', '86% 85%', '82% 18%', '51% 4%'];
const gradientKeys = ['--gradient-one', '--gradient-two', '--gradient-three', '--gradient-four', '--gradient-five', '--gradient-six', '--gradient-seven'];
const colorMap = [0, 1, 2, 0, 1, 2, 1];

function buildGradientVars(colors) {
  const vars = {};
  for (let i = 0; i < 7; i += 1) {
    const color = colors[Math.min(colorMap[i], colors.length - 1)];
    vars[gradientKeys[i]] = 'radial-gradient(at ' + gradientPositions[i] + ', ' + color + ' 0px, transparent 50%)';
  }
  vars['--gradient-base'] = 'linear-gradient(' + colors[0] + ' 0 100%)';
  return vars;
}

function BorderGlow({
  children,
  className = '',
  edgeSensitivity = 30,
  glowColor = '195 92 70',
  backgroundColor = '#080b12',
  borderRadius = 0,
  glowRadius = 40,
  glowIntensity = 1,
  coneSpread = 24,
  colors = ['#38bdf8', '#6366f1', '#67ffda'],
  fillOpacity = 0.34
}) {
  const cardRef = useRef(null);

  const getCenterOfElement = useCallback((el) => {
    const rect = el.getBoundingClientRect();
    return [rect.width / 2, rect.height / 2];
  }, []);

  const getEdgeProximity = useCallback((el, x, y) => {
    const [cx, cy] = getCenterOfElement(el);
    const dx = x - cx;
    const dy = y - cy;
    let kx = Infinity;
    let ky = Infinity;
    if (dx !== 0) kx = cx / Math.abs(dx);
    if (dy !== 0) ky = cy / Math.abs(dy);
    return Math.min(Math.max(1 / Math.min(kx, ky), 0), 1);
  }, [getCenterOfElement]);

  const getCursorAngle = useCallback((el, x, y) => {
    const [cx, cy] = getCenterOfElement(el);
    const dx = x - cx;
    const dy = y - cy;
    if (dx === 0 && dy === 0) return 0;
    let degrees = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
    if (degrees < 0) degrees += 360;
    return degrees;
  }, [getCenterOfElement]);

  const handlePointerMove = useCallback((event) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const edge = getEdgeProximity(card, x, y);
    const angle = getCursorAngle(card, x, y);
    card.style.setProperty('--edge-proximity', (edge * 100).toFixed(3));
    card.style.setProperty('--cursor-angle', angle.toFixed(3) + 'deg');
  }, [getEdgeProximity, getCursorAngle]);

  const handlePointerLeave = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty('--edge-proximity', '0');
  }, []);

  return h('div', {
    ref: cardRef,
    onPointerMove: handlePointerMove,
    onPointerLeave: handlePointerLeave,
    className: 'border-glow-card ' + className,
    style: {
      '--card-bg': backgroundColor,
      '--edge-sensitivity': edgeSensitivity,
      '--border-radius': borderRadius + 'px',
      '--glow-padding': glowRadius + 'px',
      '--cone-spread': coneSpread,
      '--fill-opacity': fillOpacity,
      ...buildGlowVars(glowColor, glowIntensity),
      ...buildGradientVars(colors)
    }
  }, h('span', { className: 'edge-light' }), h('div', { className: 'border-glow-inner' }, children));
}

function usePortfolioMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = document.documentElement;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.classList.add('motion-ready');

    if (prefersReducedMotion) {
      root.classList.add('reduced-motion');
      gsap.set('.opening-curtain', { autoAlpha: 0, pointerEvents: 'none' });
      return () => root.classList.remove('motion-ready', 'reduced-motion');
    }

    const ctx = gsap.context(() => {
      gsap.set('.opening-curtain', { autoAlpha: 1, yPercent: 0 });
      gsap.set('.opening-word span', { display: 'inline-block', transformOrigin: '50% 100%' });
      gsap.set('.title-mask', { display: 'inline-block', overflow: 'hidden' });
      gsap.set('.hero-title .title-text', { display: 'inline-block', transformOrigin: '50% 100%' });
      gsap.set('.hero-video', { scale: 1.08 });

      const opening = gsap.timeline({ defaults: { ease: 'power3.out' } });
      opening
        .fromTo('.opening-word span',
          { yPercent: 110, scaleY: 0.58, autoAlpha: 0 },
          { yPercent: 0, scaleY: 1, autoAlpha: 1, duration: 0.95, stagger: { each: 0.035, from: 'center' } },
          0.06
        )
        .fromTo('.opening-meta span', { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.72, stagger: 0.06 }, 0.32)
        .fromTo('.opening-line', { scaleX: 0, transformOrigin: '50% 50%' }, { scaleX: 1, duration: 0.9, ease: 'expo.out' }, 0.34)
        .to('.opening-word span', { yPercent: -112, scaleY: 0.82, duration: 0.72, ease: 'power3.inOut', stagger: { each: 0.018, from: 'edges' } }, '+=0.08')
        .to('.opening-curtain', { yPercent: -100, duration: 0.88, ease: 'power3.inOut', pointerEvents: 'none' }, '<0.02')
        .to('.hero-video', { scale: 1, duration: 1.25, ease: 'power3.out' }, '<')
        .fromTo('.nav', { y: -34, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.82, ease: 'power3.out' }, '-=0.52')
        .fromTo('.hero-subtitle', { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.82 }, '-=0.54')
        .fromTo('.hero-title .title-text', { yPercent: 112, scaleY: 0.52, letterSpacing: '0.12em' }, { yPercent: 0, scaleY: 1, letterSpacing: '0em', duration: 1.05, ease: 'expo.out' }, '-=0.58')
        .fromTo('.hero-copy', { y: 34, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.82 }, '-=0.52')
        .fromTo('.hero-actions a', { y: 28, autoAlpha: 0, scale: 0.98 }, { y: 0, autoAlpha: 1, scale: 1, duration: 0.72, stagger: 0.08 }, '-=0.48')
        .fromTo('.hero-index, .bounce-arrow', { y: 22, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.72, stagger: 0.06 }, '-=0.42');

      document.querySelectorAll('.motion-section:not(#experience)').forEach((section) => {
        const bigTitle = section.querySelector('.motion-big-title');
        const headingTargets = section.querySelectorAll('.section-heading, .contact-inner > .section-kicker, .contact-inner h2, .contact-inner p');
        const cards = section.querySelectorAll('.project-card, .strength-card, .contact-actions a');

        if (bigTitle) {
          gsap.fromTo(bigTitle,
            { yPercent: 44, scaleX: 0.86, autoAlpha: 0 },
            {
              yPercent: 0,
              scaleX: 1,
              autoAlpha: 1,
              duration: 1.05,
              ease: 'power3.out',
              scrollTrigger: { trigger: section, start: 'top 78%', once: true }
            }
          );
        }

        if (headingTargets.length) {
          gsap.fromTo(headingTargets,
            { y: 54, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.84,
              stagger: 0.06,
              ease: 'power3.out',
              scrollTrigger: { trigger: section, start: 'top 72%', once: true }
            }
          );
        }

        if (cards.length) {
          gsap.fromTo(cards,
            { y: 72, autoAlpha: 0, scale: 0.985 },
            {
              y: 0,
              autoAlpha: 1,
              scale: 1,
              duration: 0.95,
              stagger: 0.12,
              ease: 'power3.out',
              scrollTrigger: { trigger: section, start: 'top 68%', once: true }
            }
          );
        }
      });
    });

    return () => {
      ctx.revert();
      root.classList.remove('motion-ready');
    };
  }, []);
}

function App() {
  usePortfolioMotion();

  return h(React.Fragment, null,
    h('div', { className: 'opening-curtain', 'aria-hidden': true },
      h('div', { className: 'opening-word' }, 'PORTFOLIOS'.split('').map((letter, index) => h('span', { key: letter + index }, letter))),
      h('div', { className: 'opening-meta' }, h('span', null, 'ECOMMERCE DESIGN'), h('i', { className: 'opening-line' }), h('span', null, '2026'))
    ),
    h('main', { className: 'site-shell' }, h(Hero), h(Experience), h(Projects), h(Strengths), h(Contact))
  );
}

function Hero() {
  useEffect(() => {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let raf = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.floor((window.innerWidth * window.innerHeight) / 12000);
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        size: Math.random() * 1.4 + 0.4,
        opacity: Math.random() * 0.5 + 0.18
      }));
    }

    function tick() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = window.innerWidth;
        if (p.x > window.innerWidth) p.x = 0;
        if (p.y < 0) p.y = window.innerHeight;
        if (p.y > window.innerHeight) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,' + p.opacity + ')';
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    }

    resize();
    tick();
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return h('section', { className: 'hero', id: 'home' },
    h('div', { className: 'scroll-video-container' },
      h('video', { className: 'hero-video', autoPlay: true, muted: true, loop: true, playsInline: true, preload: 'auto', poster: projectImage },
        h('source', { src: heroVideo, type: 'video/mp4' })
      ),
      h('div', { className: 'hero-video-overlay' })
    ),
    h('canvas', { id: 'particles-canvas', className: 'particles-canvas' }),
    h('nav', { className: 'nav' },
      h('a', { className: 'brand', href: '#home', 'aria-label': '回到首页' }, h('span', null, 'EC'), h('strong', null, 'DESIGNER')),
      h('div', { className: 'nav-links', 'aria-label': '页面导航' },
        h('a', { href: '#experience' }, '经历'),
        h('a', { href: '#projects' }, '项目'),
        h('a', { href: '#strengths' }, '优势'),
        h('a', { href: '#contact' }, '联系')
      ),
      h('a', { className: 'nav-contact', href: 'mailto:2245757934@qq.com' }, Icon(Mail, 18), '联系我')
    ),
    h('div', { className: 'hero-inner' },
      h('p', { className: 'eyebrow hero-subtitle' }, Icon(Sparkles, 17), 'E-commerce Visual Designer'),
      h('h1', { className: 'hero-title motion-hero-title' }, h('span', { className: 'title-mask' }, h('span', { className: 'title-text' }, 'PORTFOLIOS'))),
      h('p', { className: 'hero-copy' }, '用克制的视觉、清晰的信息层级和有记忆点的产品表现，帮助商品完成从被看见到被选择。'),
      h('div', { className: 'hero-actions' },
        h('a', { className: 'code-box', href: '#projects' }, h('span', null, '>'), h('code', null, 'view selected projects')),
        h('a', { className: 'primary-action', href: '#projects' }, '查看作品', Icon(ArrowUpRight, 20))
      )
    ),
    h('a', { className: 'bounce-arrow', href: '#experience', 'aria-label': '向下查看' }, Icon(ChevronDown, 28)),
    h('div', { className: 'hero-index' }, h('span', null, '01'), h('span', null, 'PORTFOLIO'))
  );
}

function Experience() {
  const infoRows = [
    { label: '姓名', value: '郭世恒' },
    { label: '职业定位', value: '电商视觉设计师 / 3D 设计师' },
    { label: '擅长方向', value: '亚马逊视觉 / 产品建模 / 渲染 / 详情页主图' },
    { label: '软件', value: 'PS / C4D / OC / PLASTICITY / AIGC' },
    { label: '地址', value: '深圳 / 广州' },
    { label: '年龄', value: '18岁' },
    { label: '电话', value: '19236277691' }
  ];
  const experiencePoints = [
    '擅长 Photoshop / Illustrator / Cinema 4D / AIGC 等设计工具',
    '具备良好的色彩、排版、构图与视觉表现能力',
    '能够独立完成详情页、主图、店铺装修与产品表现工作'
  ];

  return h('section', { className: 'section experience intro-panel-section', id: 'experience' },
    h(BorderGlow, { className: 'intro-glow-wrap', edgeSensitivity: 24, glowColor: '195 92 70', backgroundColor: '#080b12', borderRadius: 0, glowRadius: 34, glowIntensity: 1.05, coneSpread: 22, fillOpacity: 0.22, colors: ['#ffffff', '#9ca3af', '#ffffff'] },
      h('div', { className: 'intro-panel intro-panel-resume' },
        h('div', { className: 'intro-panel-glow' }),
        h('div', { className: 'intro-left' },
          h('p', { className: 'intro-kicker' }, '个人简介'),
          h('div', { className: 'intro-photo-card real-photo-card resume-photo-card' },
            h('img', { className: 'profile-photo', src: profileImage, alt: '郭世恒头像' })
          )
        ),
        h('div', { className: 'intro-center' },
          h('span', { className: 'intro-small' }, 'ABOUT ME'),
          h('h2', null, h('span', null, '自我'), h('span', null, '介绍')),
          h('p', null, '用设计连接产品与用户，用细节成就体验与价值')
        ),
        h('div', { className: 'intro-right resume-info' },
          h('div', { className: 'resume-info-list' }, infoRows.map((item) =>
            h('div', { className: 'resume-info-row', key: item.label },
              h('span', { className: 'resume-info-icon' }, ''),
              h('strong', null, item.label),
              h('i', null),
              h('em', null, item.value)
            )
          )),
          h('div', { className: 'intro-experience resume-experience' },
            h('h3', null, '工作经历'),
            h('ul', null, experiencePoints.map((point) => h('li', { key: point }, point)))
          )
        )
      )
    )
  );
}

function Projects() {
  return h('section', { className: 'section projects motion-section', id: 'projects' },
    h('div', { className: 'motion-big-title', 'aria-hidden': true }, 'PROJECTS'),
    h('div', { className: 'section-heading' },
      h('div', null, h('p', { className: 'section-kicker' }, 'Selected Projects'), h('h2', null, '精选项目')),
      h('p', null, '大图卡片保留作品细节，适合后续替换为单个项目封面、动效展示或完整案例页入口。')
    ),
    h('div', { className: 'project-stack' }, projects.map((project, index) =>
      h('article', { className: 'project-card', key: project.title },
        h('div', { className: 'project-media motion-image' }, h('img', { src: project.image, alt: project.title })),
        h('div', { className: 'project-info' },
          h('span', null, String(index + 1).padStart(2, '0')),
          h('h3', null, project.title),
          h('p', null, project.tag),
          h('div', null, Icon(BadgeCheck, 18), project.accent)
        )
      )
    ))
  );
}

function Strengths() {
  return h('section', { className: 'section strengths motion-section', id: 'strengths' },
    h('div', { className: 'motion-big-title', 'aria-hidden': true }, 'STRENGTHS'),
    h('div', { className: 'section-heading compact' }, h('div', null, h('p', { className: 'section-kicker' }, 'Core Strengths'), h('h2', null, '个人优势'))),
    h('div', { className: 'strength-grid' }, strengths.map((item) =>
      h('article', { className: 'strength-card', key: item.title },
        h('div', { className: 'strength-icon' }, Icon(item.icon, 25)),
        h('h3', null, item.title),
        h('p', null, item.text)
      )
    ))
  );
}

function Contact() {
  return h('section', { className: 'contact-section motion-section', id: 'contact' },
    h('div', { className: 'motion-big-title', 'aria-hidden': true }, 'CONTACT'),
    h('div', { className: 'contact-bg' }, Icon(BarChart3), Icon(MousePointer2), Icon(Zap)),
    h('div', { className: 'contact-inner' },
      h('p', { className: 'section-kicker' }, 'Contact'),
      h('h2', null, '一起把下一件商品，做成更值得停留的一屏。'),
      h('p', null, '如果你需要电商视觉、产品详情页、Amazon A+ 页面、活动专题或品牌素材延展，欢迎联系我。'),
      h('div', { className: 'contact-actions' },
        h('a', { className: 'primary-action', href: 'mailto:2245757934@qq.com' }, Icon(Mail, 20), '2245757934@qq.com'),
        h('a', { className: 'ghost-action', href: 'tel:19236277691' }, Icon(Phone, 20), '19236277691'),
        h('a', { className: 'ghost-action', href: '#contact' }, Icon(MessageCircle, 20), '微信 G-ikRain')
      )
    )
  );
}

createRoot(document.getElementById('root')).render(h(App));
