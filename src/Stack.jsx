import { useEffect, useRef, useState } from 'react';
import Scramble from './Scramble';
import { usePrefs } from './prefs';
import { stack, uses, places, projects, ui } from './data';

const GROUP_ICONS = [
  'M3 5h18v11H3zM8 20h8M12 16v4',                                                              // frontend
  'M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01',                                                // backend
  'M4 6c0-4 16-4 16 0s-16 4-16 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0',                       // datos
  'M14 6a5 5 0 0 0-6 6l-5 5v4h4l5-5a5 5 0 0 0 6-6l-3 3-4-4z',                                  // herramientas
];

// En la esfera solo van los logos que se pueden pulsar
const orbs = stack.flatMap(g => g.items).filter(i => i.icon && uses[i.name]);
// Reparto uniforme de puntos sobre una esfera (espiral de Fibonacci)
const points = orbs.map((_, n) => {
  const y = 1 - (n + 0.5) * 2 / orbs.length, r = Math.sqrt(1 - y * y), a = n * 2.39996;
  return [Math.cos(a) * r, y, Math.sin(a) * r];
});

function Sphere({ onPick }) {
  const { tr } = usePrefs();
  const [paused, setPaused] = useState(false);
  const box = useRef();
  const els = useRef([]);
  const s = useRef({ ax: -0.3, ay: 0, down: null, hover: false, paused: false });
  s.current.paused = paused;

  const draw = () => {
    const { ax, ay } = s.current;
    points.forEach(([x, y, z], n) => {
      const x1 = x * Math.cos(ay) + z * Math.sin(ay), z1 = z * Math.cos(ay) - x * Math.sin(ay);
      const y2 = y * Math.cos(ax) - z1 * Math.sin(ax), z2 = y * Math.sin(ax) + z1 * Math.cos(ax);
      const depth = (z2 + 1) / 2, el = els.current[n];
      el.style.translate = `${(x1 * 42).toFixed(2)}cqw ${(y2 * 42).toFixed(2)}cqw`;
      el.style.scale = (0.65 + depth * 0.45).toFixed(3);
      el.style.opacity = (0.3 + depth * 0.7).toFixed(2);
      el.style.zIndex = Math.round(depth * 100);
    });
  };

  // Solo anima mientras la esfera está en pantalla
  useEffect(() => {
    draw();
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    let id = 0, last = 0;
    // Una vuelta cada ~16 s, igual a 60 que a 120 Hz
    const tick = now => {
      const c = s.current, dt = Math.min(now - (last || now), 50);
      last = now;
      if (!c.paused && !c.hover && !c.down && !still.matches) { c.ay += dt * 0.0004; draw(); }
      id = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(es => { cancelAnimationFrame(id); last = 0; if (es.at(-1).isIntersecting) id = requestAnimationFrame(tick); });
    io.observe(box.current);
    return () => { io.disconnect(); cancelAnimationFrame(id); };
  }, []);

  const move = e => {
    const c = s.current;
    if (!c.down) return;
    const dx = e.clientX - c.down.x, dy = e.clientY - c.down.y;
    if (!c.down.drag && Math.hypot(dx, dy) < 5) return;
    // Al capturar el puntero, un arrastre no termina en clic sobre un logo
    if (!c.down.drag) box.current.setPointerCapture(e.pointerId);
    c.ay += dx * 0.008; c.ax -= dy * 0.008;
    c.down = { x: e.clientX, y: e.clientY, drag: true };
    draw();
  };
  const up = () => { s.current.down = null; };

  return (
    <div className="sphere-wrap">
      <div className="sphere" ref={box} aria-hidden="true"
        onPointerDown={e => { s.current.down = { x: e.clientX, y: e.clientY }; }}
        onPointerMove={move} onPointerUp={up} onPointerCancel={up}
        onPointerLeave={up}>
        <svg viewBox="-50 -50 100 100">
          <circle r="42" />
          {[14, 28].map(rx => <ellipse key={rx} rx={rx} ry="42" />)}
          {[14, 28].map(ry => <ellipse key={ry} rx="42" ry={ry} />)}
          <path d="M-42 0H42M0-42V42" />
        </svg>
        {orbs.map((o, n) => (
          <button key={o.name} type="button" tabIndex={-1} className="orb" title={o.name} ref={el => (els.current[n] = el)} onClick={() => { s.current.hover = false; onPick(o.name); }}
            onPointerMove={e => { if (e.pointerType === 'mouse') s.current.hover = true; }}
            onPointerLeave={() => { s.current.hover = false; }}>
            <img src={o.icon} alt="" width="28" height="28" loading="lazy" draggable="false" className={o.invert ? 'invert' : ''} />
          </button>
        ))}
      </div>
      <p className="sphere-hint">
        {tr(ui.sphereHint)}
        <button type="button" onClick={() => setPaused(p => !p)} aria-label={tr(paused ? ui.spherePlay : ui.spherePause)}>{paused ? '▶' : '❚❚'}</button>
      </p>
    </div>
  );
}

export default function Stack() {
  const { tr } = usePrefs();
  const [sel, setSel] = useState(null);
  const dlg = useRef();
  useEffect(() => { if (sel && !dlg.current.open) dlg.current.showModal(); }, [sel]);

  const rows = (sel && uses[sel] || []).map(([key, es, en]) => ({ key, how: tr({ es, en }), project: projects.find(p => p.title === key), place: places[key] }));
  const mine = rows.filter(r => r.project), other = rows.filter(r => r.place);

  // Cierra la ventana y baja al destino. Las tarjetas son sticky: se mide su sitio natural sin sticky.
  const jump = el => {
    dlg.current.close();
    const grid = el.closest('.project-grid');
    grid?.classList.add('flat');
    const offset = parseFloat(el.style.getPropertyValue('--top') || getComputedStyle(el).scrollMarginTop) || 0;
    const top = el.getBoundingClientRect().top + scrollY - offset;
    grid?.classList.remove('flat');
    el.tabIndex = -1;
    el.focus({ preventScroll: true });
    scrollTo({ top });
  };

  return (
    <section id="habilidades" className="section stack-sec">
      <div className="stack-left">
        <Scramble as="h2" className="h-xl" text={tr(ui.stack)} />
        <Sphere onPick={setSel} />
      </div>
      <dl className="stack">
        {stack.map((g, n) => (
          <div key={g.group.es}>
            <dt>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={GROUP_ICONS[n]} /></svg>
              <h3>{tr(g.group)}</h3>
            </dt>
            <dd>
              <ul className="chips">
                {g.items.map(i => {
                  const Tag = uses[i.name] ? 'button' : 'span';
                  return (
                    <li key={i.name}>
                      <Tag className="chip" {...(uses[i.name] && { type: 'button', 'aria-haspopup': 'dialog', title: tr(ui.usedIn), onClick: () => setSel(i.name) })}>
                        {i.icon && <img src={i.icon} alt="" width="16" height="16" loading="lazy" className={i.invert ? 'invert' : ''} />}
                        {i.name}
                        {uses[i.name] && <span aria-hidden="true">↗</span>}
                      </Tag>
                    </li>
                  );
                })}
              </ul>
            </dd>
          </div>
        ))}
      </dl>

      <dialog ref={dlg} className="uses" aria-labelledby="uses-title" onClose={() => setSel(null)} onClick={e => e.target === dlg.current && dlg.current.close()}>
        <div className="uses-body">
          <button type="button" className="uses-close" onClick={() => dlg.current.close()} aria-label={tr(ui.lbClose)}>×</button>
          <h3 id="uses-title">{sel}</h3>
          {mine.length > 0 && <>
            <h4 className="label">{tr(ui.relProjects)}</h4>
            <ul>
              {mine.map(r => (
                <li key={r.key}>
                  <button type="button" className="use" onClick={() => jump(document.getElementById(`p-${r.key}`))}>
                    <img src={r.project.shots[0].src} alt="" />
                    <span><b>{r.key}</b>{r.how}</span>
                    <i aria-hidden="true">↓</i>
                  </button>
                </li>
              ))}
            </ul>
          </>}
          {other.length > 0 && <>
            <h4 className="label">{tr(ui.relOther)}</h4>
            <ul>
              {other.map(r => {
                const inner = r.place.href.startsWith('#');
                return (
                  <li key={r.key}>
                    <a className="use" href={r.place.href} {...(inner
                      ? { onClick: e => { e.preventDefault(); jump(document.querySelector(r.place.href)); } }
                      : { target: '_blank', rel: 'noopener noreferrer' })}>
                      <span><b>{r.place.name} · {tr(r.place.kind)}</b>{r.how}</span>
                      <i aria-hidden="true">{inner ? '↑' : '↗'}</i>
                    </a>
                  </li>
                );
              })}
            </ul>
          </>}
        </div>
      </dialog>
    </section>
  );
}
