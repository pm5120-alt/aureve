import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";

/* Renders children (lazy 3D chunks) only when the placeholder nears the viewport. */
export function LazyOnView({
  children,
  className = "",
  minHeight,
  id,
}: {
  children: ReactNode;
  className?: string;
  minHeight: string;
  id?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { rootMargin: "900px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} id={on ? undefined : id} className={className} style={on ? undefined : { minHeight }}>
      {on && <Suspense fallback={<div style={{ minHeight }} />}>{children}</Suspense>}
    </div>
  );
}
