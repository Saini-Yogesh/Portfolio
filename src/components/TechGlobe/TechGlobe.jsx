import React, { useContext, useEffect, useRef, useState } from "react";
import { ThemeContext } from "../../ThemeContext";
import "./TechGlobeCSS.css";

const iconTextures = [
  "/images/techGlobeIcons/c-original.svg",
  "/images/techGlobeIcons/cplusplus-original.svg",
  "/images/techGlobeIcons/css3-original.svg",
  "/images/techGlobeIcons/express-original-wordmark.svg",
  "/images/techGlobeIcons/git-original.svg",
  "/images/techGlobeIcons/github-original-wordmark.svg",
  "/images/techGlobeIcons/html5-original.svg",
  "/images/techGlobeIcons/javascript-original.svg",
  "/images/techGlobeIcons/json-original.svg",
  "/images/techGlobeIcons/mongoose-original-wordmark.svg",
  "/images/techGlobeIcons/mongodb-original.svg",
  "/images/techGlobeIcons/nextjs-original.svg",
  "/images/techGlobeIcons/nodejs-original.svg",
  "/images/techGlobeIcons/nodemon-original.svg",
  "/images/techGlobeIcons/npm-original-wordmark.svg",
  "/images/techGlobeIcons/fastapi-original.svg",
  "/images/techGlobeIcons/postman-original.svg",
  "/images/techGlobeIcons/react-original.svg",
  "/images/techGlobeIcons/redux-original.svg",
  "/images/techGlobeIcons/tailwindcss-original.svg",
  "/images/techGlobeIcons/vscode-original.svg",
  "/images/techGlobeIcons/bootstrap-original.svg",
  "/images/techGlobeIcons/typescript-original.svg",
  "/images/techGlobeIcons/vercel-original-wordmark.svg",
  "/images/techGlobeIcons/apache-airflow.svg",
  "/images/techGlobeIcons/python.svg",
  "/images/techGlobeIcons/mysql.svg",
];

function createFibonacciSphere(samples) {
  const pts = [];
  const offset = 2 / samples;
  const increment = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < samples; i++) {
    const y = i * offset - 1 + offset / 2;
    const r = Math.sqrt(1 - y * y);
    const phi = i * increment;
    pts.push({ x: Math.cos(phi) * r, y, z: Math.sin(phi) * r });
  }
  return pts;
}

const unitPoints = createFibonacciSphere(iconTextures.length);
const edges = [];
for (let i = 0; i < unitPoints.length; i++) {
  for (let j = i + 1; j < unitPoints.length; j++) {
    const dx = unitPoints[i].x - unitPoints[j].x;
    const dy = unitPoints[i].y - unitPoints[j].y;
    const dz = unitPoints[i].z - unitPoints[j].z;
    if (Math.hypot(dx, dy, dz) < 0.75) edges.push([i, j]);
  }
}

const getPalette = (theme) =>
  theme === "light"
    ? {
        line: "rgba(156, 143, 128, 0.28)",
        glow: "rgba(194, 65, 12, 0.055)",
      }
    : {
        line: "rgba(224, 99, 58, 0.22)",
        glow: "rgba(224, 99, 58, 0.075)",
      };

const SkillTagCloud = ({ fallback }) => {
  const { theme } = useContext(ThemeContext) || { theme: "dark" };
  const [unavailable, setUnavailable] = useState(false);
  const canvasRef = useRef(null);
  const sectionRef = useRef(null);
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (unavailable || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setUnavailable(true);
      return;
    }

    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
    const cssSize = Math.min(canvas.parentElement?.clientWidth || 340, 360);

    canvas.width = Math.round(cssSize * dpr);
    canvas.height = Math.round(cssSize * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = cssSize / 2;
    const cy = cssSize / 2;
    const radius = cssSize * 0.36;
    const baseIconSize = cssSize * 0.088;
    const fov = 3.2;

    const loadedImages = new Array(iconTextures.length).fill(null);
    const images = iconTextures.map((url, idx) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        loadedImages[idx] = img;
      };
      img.src = import.meta.env.BASE_URL + url.slice(1);
      return img;
    });

    let rotX = 0.2;
    let rotY = 0;
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let rafId = null;
    let isInView = true;
    let isPageVisible = !document.hidden;

    const projected = unitPoints.map(() => ({ x: 0, y: 0, z: 0, s: 1, idx: 0 }));

    const draw = () => {
      ctx.clearRect(0, 0, cssSize, cssSize);
      const palette = getPalette(themeRef.current);

      const grad = ctx.createRadialGradient(cx, cy, radius * 0.15, cx, cy, radius * 1.18);
      grad.addColorStop(0, palette.glow);
      grad.addColorStop(1, "transparent");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.18, 0, Math.PI * 2);
      ctx.fill();

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      for (let i = 0; i < unitPoints.length; i++) {
        const p = unitPoints[i];
        const x1 = p.x * cosY + p.z * sinY;
        const z1 = -p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;
        const scale = fov / (fov - z2);
        const out = projected[i];
        out.x = cx + x1 * radius * scale;
        out.y = cy + y2 * radius * scale;
        out.z = z2;
        out.s = scale;
        out.idx = i;
      }

      if (!isMobile) {
        ctx.strokeStyle = palette.line;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let k = 0; k < edges.length; k++) {
          const a = projected[edges[k][0]];
          const b = projected[edges[k][1]];
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
        }
        ctx.stroke();
      }

      const order = [...projected].sort((a, b) => a.z - b.z);
      for (let i = 0; i < order.length; i++) {
        const item = order[i];
        const img = loadedImages[item.idx];
        if (!img) continue;
        const size = baseIconSize * item.s;
        ctx.globalAlpha = 0.38 + 0.62 * ((item.z + 1) * 0.5);
        ctx.drawImage(img, item.x - size / 2, item.y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
    };

    const shouldAnimate = () => isInView && isPageVisible;

    const animate = () => {
      if (!shouldAnimate()) {
        rafId = null;
        return;
      }
      if (!isDragging) rotY += 0.0045;
      draw();
      rafId = requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      if (!rafId && shouldAnimate()) animate();
    };

    const onPointerDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerMove = (e) => {
      if (!isDragging) return;
      rotY += (e.clientX - prevX) * 0.006;
      rotX += (e.clientY - prevY) * 0.006;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInView = entry.isIntersecting;
        if (isInView) startAnimation();
      },
      { threshold: 0.05 },
    );
    if (section) observer.observe(section);

    const onVisibilityChange = () => {
      isPageVisible = !document.hidden;
      if (isPageVisible) startAnimation();
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    canvas.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);

    startAnimation();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      for (const img of images) img.onload = null;
    };
  }, [unavailable]);

  if (unavailable) return fallback;

  return (
    <div aria-hidden="true" ref={sectionRef} className="iconssphear-section">
      <canvas ref={canvasRef} className="iconssphear-canvas" />
    </div>
  );
};

export default SkillTagCloud;
