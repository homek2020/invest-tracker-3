import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { VIEWBOX_HEIGHT } from './chartUtils';

export function useChartViewBox(chartHeight: number) {
  const containerRef = useRef<HTMLDivElement>(null);

  const compute = (w: number) => Math.round(w * VIEWBOX_HEIGHT / chartHeight);

  const [viewBoxWidth, setViewBoxWidth] = useState<number>(
    () => compute(960) // placeholder, immediately overridden by useLayoutEffect
  );

  // Measure synchronously before first paint to avoid a stretched-text flash
  useLayoutEffect(() => {
    const w = containerRef.current?.clientWidth ?? 0;
    if (w > 0) setViewBoxWidth(compute(w));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chartHeight]);

  // Keep in sync on resize
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const w = entries[0].contentRect.width;
      if (w > 0) setViewBoxWidth(compute(w));
    });
    ro.observe(el);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chartHeight]);

  return { containerRef, viewBoxWidth };
}
