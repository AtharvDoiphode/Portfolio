// Faint grid + one slow ultramarine glow for dark sections. Sits behind content (-z-10 in the section's stacking context).
export function SectionBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit]">
      <div
        className="absolute inset-0 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_50%,#000_40%,transparent_100%)]"
        style={{
          backgroundImage: "linear-gradient(rgb(247 243 245 / 0.03) 1px, transparent 1px), linear-gradient(90deg, rgb(247 243 245 / 0.03) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <div className="drift absolute top-[10%] left-[55%] size-[min(720px,110vw)] rounded-full" style={{ background: "radial-gradient(closest-side, rgb(59 75 255 / 0.10), transparent)" }} />
    </div>
  );
}
