import { useEffect, useState } from 'react';
import './fx.css';

/**
 * FxLayer - 动效层
 * 浏览器接管后给 <html> 加 data-fx，fx.css 里的规则都挂在这个属性下面。
 * 预渲染时什么都不输出，网页一到内容就在，动效是后叠上去的。
 */

const easeOutExpo = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

/** 打开动效，返回关闭函数 */
function activate() {
  const html = document.documentElement;
  const scrollDriven = typeof CSS !== 'undefined' && CSS.supports('animation-timeline: view()');

  html.dataset.fx = '';
  // 不支持滚动驱动动画的浏览器：改成进入视口时播放一次
  if (!scrollDriven) html.dataset.fxIo = '';

  const cleanups = [];

  // 数字滚动：网页里写的始终是最终数字，进入视口时才从 0 滚上去
  const counters = new Map();
  const runCounter = (el) => {
    if (counters.has(el)) return;
    const finalText = el.textContent;
    const m = /^(\d+)(.*)$/.exec(finalText);
    if (!m) return;
    const target = Number(m[1]);
    const state = { finalText, raf: 0 };
    counters.set(el, state);
    el.style.minWidth = `${el.offsetWidth}px`;
    el.style.display = getComputedStyle(el).display === 'block' ? 'block' : 'inline-block';
    const duration = 1100 + Math.min(target, 100) * 4;
    let start = 0;
    const tick = (now) => {
      if (!start) start = now;
      const t = Math.min((now - start) / duration, 1);
      el.textContent = `${Math.round(target * easeOutExpo(t))}${m[2]}`;
      if (t < 1) state.raf = requestAnimationFrame(tick);
      else el.textContent = finalText;
    };
    el.textContent = `0${m[2]}`;
    state.raf = requestAnimationFrame(tick);
  };

  // 进入视口时打标记，样式据此播放一次
  const seen = new Set();
  const onSeen = (observer) => (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      observer.unobserve(el);
      if (el.hasAttribute('data-fx-count')) runCounter(el);
      else {
        el.classList.add('fx-seen');
        seen.add(el);
      }
    });
  };
  const io = new IntersectionObserver((e) => onSeen(io)(e), { rootMargin: '0px 0px -12% 0px', threshold: 0 });
  // 时间轴等滚到屏幕中下部再开始画，免得在屏幕边上悄悄播完
  const ioLate = new IntersectionObserver((e) => onSeen(ioLate)(e), { rootMargin: '0px 0px -32% 0px', threshold: 0 });
  document
    .querySelectorAll('[data-fx-count], .fx-rise, .fx-head, .fx-card')
    .forEach((el) => io.observe(el));
  document.querySelectorAll('.fx-timeline').forEach((el) => ioLate.observe(el));

  cleanups.push(() => {
    io.disconnect();
    ioLate.disconnect();
    seen.forEach((el) => el.classList.remove('fx-seen'));
    counters.forEach((state, el) => {
      cancelAnimationFrame(state.raf);
      el.textContent = state.finalText;
      el.style.minWidth = '';
      el.style.display = '';
    });
  });

  // 卡片边框的光跟着鼠标走：只在有鼠标的设备上开，用 rAF 合并，一帧最多写一次
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let raf = 0;
    let last = null;
    const touched = new Set();
    const flush = () => {
      raf = 0;
      if (!last) return;
      const { clientX, clientY, target } = last;
      const el = target instanceof Element ? target.closest('.fx-card') : null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${Math.round(clientX - r.left)}px`);
      el.style.setProperty('--my', `${Math.round(clientY - r.top)}px`);
      touched.add(el);
    };
    const onMove = (e) => {
      last = e;
      if (!raf) raf = requestAnimationFrame(flush);
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    cleanups.push(() => {
      document.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
      touched.forEach((el) => {
        el.style.removeProperty('--mx');
        el.style.removeProperty('--my');
      });
    });
  }

  return () => {
    cleanups.forEach((fn) => fn());
    delete html.dataset.fx;
    delete html.dataset.fxIo;
  };
}

export const FxLayer = () => {
  // 预渲染和接管的第一帧都是 false，什么也不画
  const [on, setOn] = useState(false);

  useEffect(() => {
    // 系统开了「减弱动态效果」就整套不开，中途切换也跟着变
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let stop = null;
    const sync = () => {
      if (stop) {
        stop();
        stop = null;
      }
      if (!reduce.matches) stop = activate();
      setOn(!reduce.matches);
    };
    sync();
    reduce.addEventListener('change', sync);
    return () => {
      reduce.removeEventListener('change', sync);
      if (stop) stop();
    };
  }, []);

  return on ? <div className="fx-progress" aria-hidden="true" /> : null;
};

export default FxLayer;
