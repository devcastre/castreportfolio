export default function SoftwareUI({ software }) {
  return (
    <div
      tabIndex={0}
      className="group relative isolate size-28 outline-none zoom-75 md:zoom-90 xl:zoom-100">
      <div
        className="
          absolute inset-0 flex items-center justify-center
          rounded-full border-4 border-(--edge) box-border
          bg-[linear-gradient(145deg,color-mix(in_srgb,var(--bg-color),black_15%),color-mix(in_srgb,var(--bg-color),white_12%))]
          shadow-[inset_-2px_2px_0_var(--hi-edge),inset_2px_-2px_0_var(--lo-edge)]
          transition-all duration-300

          before:content-[''] before:absolute before:-z-10
          before:size-[7.25em] before:rounded-full
          before:bg-[linear-gradient(145deg,color-mix(in_srgb,var(--bg-color),white_5%),color-mix(in_srgb,var(--bg-color),white_22%))]
          before:shadow-[-11px_11px_22px_var(--blur-dark),11px_-11px_22px_var(--blur-light)]

          group-hover:border-(--led)
          group-hover:shadow-[inset_2px_-2px_0_var(--hi-edge),inset_-2px_2px_0_var(--lo-edge),inset_0_0_16px_var(--led-mid),0_0_10px_var(--led),0_0_30px_var(--led-mid),0_0_60px_var(--led-soft)]
          group-focus-visible:border-(--led)
          group-focus-visible:shadow-[inset_2px_-2px_0_var(--hi-edge),inset_-2px_2px_0_var(--lo-edge),inset_0_0_16px_var(--led-mid),0_0_10px_var(--led),0_0_30px_var(--led-mid),0_0_60px_var(--led-soft)]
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
            drop-shadow-[-1px_1px_0_var(--lo-edge)]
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