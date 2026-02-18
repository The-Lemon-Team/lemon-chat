import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

const XS_MAX = 576;

export interface ContainerBreakpointProps {
  children: (isMobile: boolean) => ReactNode;
  fallbackIsMobile?: boolean;
}

export function ContainerBreakpoint({
  children,
  fallbackIsMobile = typeof window !== "undefined" ? window.innerWidth < XS_MAX : false,
}: ContainerBreakpointProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(fallbackIsMobile);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = () => {
      const w = el.offsetWidth;
      setIsMobile(w < XS_MAX);
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className="h-full w-full min-w-0">
      {children(isMobile)}
    </div>
  );
}
