import { useEffect, useRef } from 'react';
import { mod, clamp, smooth as sm, reducedMotion } from '../utils/math';

export default function useShelf(options) {
  const opts = useRef(options);
  opts.current = options;
  const api = useRef({});
  const direction = useRef(1);

  useEffect(() => {
    const { shelfRef, stageRef, lockedRef } = opts.current;
    const shelf = shelfRef.current;
    const still = reducedMotion();
    const cl = clamp;
    const events = new AbortController();
    const on = (target, type, fn, extra) => target.addEventListener(type, fn, { signal: events.signal, ...extra });
    const tapes = [...stageRef.current.children].map((e, v) => ({ e, v, l: 0, h: false, sp: e.children[0], cv: e.children[1] }));
    tapes.forEach((t) => { on(t.e, 'pointerenter', () => { t.h = true; }); on(t.e, 'pointerleave', () => { t.h = false; }); });

    let H, ws, d, gap, U, XS, raf, idle, drag, moved;
    let s = 12, T = 12, cur = -1, mx = innerWidth / 2, my = 0, tx = 0, ty = 0, last = performance.now();

    function size() {
      const p = document.createElement('div');
      p.style.cssText = 'position:fixed;height:var(--H)';
      document.body.append(p);
      H = p.offsetHeight;
      p.remove();
      ws=H*142/840;d=H*474/730;gap=H*.035;U=H*(innerWidth<768?1.05:1.3);XS=[0];for(let u=2;u<=3*U;u+=2)XS.push(XS.at(-1)+2/(1+(u/U)**1.6));
for(const t of tapes){Object.assign(t.sp.style,{width:`${ws}px`,left:`${-ws/2}px`,transform:`translateZ(${d/2}px)`});Object.assign(t.cv.style,{width:`${d}px`,left:`${-d/2}px`,transform:`rotateY(90deg) translateZ(${ws/2}px)`})};
    }

    function frame(now) {
      const dt = cl((now - last) / 1000, 0, 0.05);
      last = now;
      s += (T - s) * (still ? 1 : 1 - Math.exp(-(drag ? 18 : 5.2) * dt));
      if (Math.abs(s) > 144) { const n = Math.trunc(s / 36) * 36; s -= n; T -= n; if (drag) drag.T -= n; }
      const c = mod(Math.round(s), 12);
      if (c !== cur) { cur = c; direction.current = Math.sign(T - s) || 1; opts.current.onActive(c); }
const r0=shelf.getBoundingClientRect(),cy=r0.top+r0.height/2,on=!lockedRef.current&&Math.abs(mx-innerWidth/2)<.55*d&&Math.abs(my-cy)<.55*H&&Math.abs(T-s)<.3,e7=1-Math.exp(-7*dt);
ty+=((on?(mx-innerWidth/2)/(.55*d)*8:(mx/innerWidth-.5)*4)-ty)*e7;tx+=((on?-(my-cy)/(H/2)*5:0)-tx)*e7;
for(const t of tapes){const r=mod(t.v-s+18,36)-18,a=Math.abs(r),o=sm(1-a),Br=a<1?(r+Math.sin(Math.PI*r)/Math.PI)/2:Math.sign(r)*.5,u=r*(ws+gap)+(d-ws+1.4*gap)*Br,au=Math.abs(u);
t.r=r;t.e.style.display=au>U*1.95?'none':'';if(au>U*1.95)continue;
const sc=1/(1+(au/U)**1.6),k=1/sc,sg=Math.sign(u);t.l+=((t.h&&a>.5?1:0)-t.l)*(still?1:1-Math.exp(-12*dt));
const z=1400*(1-k)+o*H*.1,X=sg*XS[Math.min(XS.length-1,Math.round(au/2))]*k,Y=(H*.5*(1-sc)*.42+o*H*.012-t.l*H*.05)*k;
t.e.style.transform=`translate3d(${X}px,${Y}px,${z}px) rotateX(${tx*o}deg) rotateY(${sg*Math.min(1,au/U)*26*(1-o)-90*o+ty*o}deg)`;
t.e.style.zIndex=Math.round(3000+z);t.sp.style.setProperty('--s',Math.min(.6,o*.55+(1-sc)*.32));t.cv.style.setProperty('--s',(1-o)*.82)}
raf = requestAnimationFrame(frame);
    }

    const coverClip = () => {
      const r = tapes.reduce((a, b) => (Math.abs(a.r) < Math.abs(b.r) ? a : b)).cv.getBoundingClientRect();
      return `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px round 3px)`;
    };
    const show = () => {
      if (lockedRef.current) return;
      T = Math.round(T); s = T;
      opts.current.onOpen(mod(T, 12), coverClip());
    };
    const step = (n) => { T = Math.round(T) + n; };
    const goToMonth = (i) => {
      const n = Math.round(T);
      T = n + mod(i - n + 6, 12) - 6;
    };
    api.current = { step, goToMonth, coverClip };

    size();
    on(window, 'resize', size);
    on(window, 'keydown', (e) => {
      if (lockedRef.current) return;
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'Enter' && e.target === document.body) show();
    });
    on(shelf, 'pointerdown', (e) => { drag = { x: e.clientX, T: s, t: tapes.find((t) => t.e.contains(e.target)) }; moved = false; });
    on(window, 'pointermove', (e) => {
      mx = e.clientX; my = e.clientY;
      if (!drag) return;
      const dx = mx - drag.x;
      if (Math.abs(dx) > 5) moved = true;
      if (moved) T = drag.T - dx / (ws + gap);
    });
    on(window, 'pointerup', () => {
      if (!drag) return;
      const { t } = drag;
      drag = null;
      if (moved) T = Math.round(T);
      else if (t) { if (Math.abs(t.r) < 0.5) show(); else T = Math.round(T + t.r); }
    });
    on(window, 'pointercancel', () => { drag = null; T = Math.round(T); });
    on(window, 'wheel', (e) => {
      if (lockedRef.current) return;
      T += (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) / (ws + gap) * 0.5;
      clearTimeout(idle);
      idle = setTimeout(() => { T = Math.round(T); }, 160);
    }, { passive: true });
    raf = requestAnimationFrame(frame);

    return () => { events.abort(); cancelAnimationFrame(raf); clearTimeout(idle); };
  }, []);

  const call = useRef({
    step: (n) => api.current.step(n),
    goToMonth: (i) => api.current.goToMonth(i),
    coverClip: () => api.current.coverClip(),
  });
  return { ...call.current, direction };
}
