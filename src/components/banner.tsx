/**
 * Pixel-art waterfall banner (animated GIF). Rendered with a plain <img>
 * so the animation is preserved and pixels stay crisp.
 */
export function Banner() {
  return (
    <div className="relative h-32 w-full overflow-hidden rounded-sm border border-dashed border-line bg-surface sm:h-52">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/banner.gif"
        alt=""
        aria-hidden
        className="absolute inset-0 size-full object-cover object-center [image-rendering:pixelated]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
      <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-1.5 font-mono text-[11px] text-white/75 sm:bottom-4 sm:left-4 sm:text-xs">
        <span className="text-white">~/justify</span>
        <span>$ ship --web --desktop</span>
        <span className="inline-block h-3.5 w-[7px] animate-pulse bg-white" />
      </div>
    </div>
  );
}
