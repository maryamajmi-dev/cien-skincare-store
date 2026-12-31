import { Children, useEffect, useRef, useState, type ReactNode } from "react";

export function Carousel({ children, label }: { children: ReactNode; label: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const [thumb, setThumb] = useState<{ width: number; left: number } | null>(null);

  const measure = () => {
    const { scrollWidth, clientWidth, scrollLeft } = ref.current!;
    setThumb(
      scrollWidth - clientWidth > 1
        ? { width: clientWidth / scrollWidth, left: scrollLeft / scrollWidth }
        : null,
    );
  };

  useEffect(() => {
    const observer = new ResizeObserver(measure);
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex flex-col gap-8">
      <ul
        ref={ref}
        aria-label={label}
        onScroll={measure}
        className="flex snap-x snap-mandatory gap-[3px] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {Children.map(children, (child) => (
          <li className="flex w-[78%] shrink-0 snap-start flex-col sm:w-[calc((100%-3px)/2)] lg:w-[calc((100%-9px)/4)]">
            {child}
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="h-0.5 bg-sand-400">
        {/* 651/1336 is the design's resting thumb when nothing overflows */}
        <div
          className="h-full bg-foreground"
          style={{
            width: `${(thumb?.width ?? 651 / 1336) * 100}%`,
            marginLeft: `${(thumb?.left ?? 0) * 100}%`,
          }}
        />
      </div>
    </div>
  );
}
