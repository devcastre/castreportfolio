export default function SoftwareUI({ software }) {
  return (
    <div
      tabIndex={0}
      className="
        group relative isolate size-28 outline-none

        [--hi:color-mix(in_srgb,var(--bg-color),white_30%)]
        [--lo:color-mix(in_srgb,var(--bg-color),black_45%)]
        [--edge:color-mix(in_srgb,var(--bg-color),black_60%)]
        [--glow-dark:color-mix(in_srgb,var(--bg-color),black_55%)]
        [--glow-light:color-mix(in_srgb,var(--bg-color),white_18%)]

        [--led:var(--secondary-color)]
        [--led-mid:color-mix(in_srgb,var(--secondary-color),transparent_50%)]
        [--led-soft:color-mix(in_srgb,var(--secondary-color),transparent_75%)]
      "
    >
      <div
        className="
          absolute inset-0 flex items-center justify-center
          rounded-full border-4 border-(--edge) box-border
          bg-[linear-gradient(145deg,color-mix(in_srgb,var(--bg-color),black_15%),color-mix(in_srgb,var(--bg-color),white_12%))]
          shadow-[inset_2px_2px_0_var(--hi),inset_-2px_-2px_0_var(--lo)]
          transition-all duration-300

          before:content-[''] before:absolute before:-z-10
          before:size-[7.25em] before:rounded-full
          before:bg-[linear-gradient(145deg,color-mix(in_srgb,var(--bg-color),white_5%),color-mix(in_srgb,var(--bg-color),white_22%))]
          before:shadow-[11px_11px_22px_var(--glow-dark),-11px_-11px_22px_var(--glow-light)]

          group-hover:border-(--led)
          group-hover:shadow-[inset_-2px_-2px_0_var(--hi),inset_2px_2px_0_var(--lo),inset_0_0_16px_var(--led-mid),0_0_10px_var(--led),0_0_30px_var(--led-mid),0_0_60px_var(--led-soft)]
          group-focus-visible:border-(--led)
          group-focus-visible:shadow-[inset_-2px_-2px_0_var(--hi),inset_2px_2px_0_var(--lo),inset_0_0_16px_var(--led-mid),0_0_10px_var(--led),0_0_30px_var(--led-mid),0_0_60px_var(--led-soft)]
        "
      >
        {/* Default: icon */}
        <img
          src={software.icon}
          alt={software.name}
          className="
            absolute size-14 object-contain
            transition-all duration-300
            group-hover:opacity-0 group-hover:scale-75
            group-focus-visible:opacity-0 group-focus-visible:scale-75
          "
        />

        {/* Hover: name */}
        <span
          className="
            absolute px-2 text-center text-sm font-bold tracking-wide
            text-(--led) wrap-break-word
            [text-shadow:0_0_4px_var(--led),0_0_12px_var(--led-mid),0_0_24px_var(--led-soft)]
            opacity-0 scale-90 transition-all duration-300
            group-hover:opacity-100 group-hover:scale-100
            group-focus-visible:opacity-100 group-focus-visible:scale-100
          "
        >
          {software.name}
        </span>
      </div>
    </div>
  )
}