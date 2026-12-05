'use client';

// Collapses any whitespace (including \r\n vs \n) into single spaces,
// so server and client always produce the exact same className string.
const cx = (s) => s.replace(/\s+/g, " ").trim();

export default function PushButton({
  children = "Push",
  type = "button",
  className = "",
  ...props
}) {
  return (
    <button
      type={type}
      className={cx(`
        relative cursor-pointer rounded-full
        bg-black/75
        shadow-[0.15em_-0.15em_0.15em_-0.075em_rgba(255,255,255,0.35),-0.0375em_0.0375em_0.0675em_rgba(5,5,5,0.15)]
        transition-shadow duration-300
        disabled:cursor-not-allowed disabled:opacity-50

        [&_.button-outer]:relative
        [&_.button-outer]:z-1
        [&_.button-outer]:rounded-full
        [&_.button-outer]:transition-shadow
        [&_.button-outer]:duration-300
        hover:[&_.button-outer]:shadow-none

        active:[&_.button-inner]:scale-[0.975]

        ${className}
      `)}
      {...props}
    >
      <span
        className={cx(`
          pointer-events-none absolute inset-[-0.15em] z-0
          rounded-full opacity-25 blur-[0.0125em]
          bg-[linear-gradient(-45deg,rgba(255,255,255,0.5),transparent_20%)]
        `)}
      />

      <div
        className={cx(`
          button-outer
          shadow-[0_0.05em_0.05em_-0.01em_rgba(5,5,5,1),0_0.01em_0.01em_-0.01em_rgba(5,5,5,0.5),-0.15em_0.3em_0.1em_-0.01em_rgba(5,5,5,0.25)]
        `)}
      >
        <div
          className={cx(`
            
            button-inner relative z-1 overflow-hidden
            rounded-full px-10 py-2.5

            bg-[linear-gradient(225deg,rgba(245,245,245,1),rgba(180,180,180,1))]

            [clip-path:inset(0_0_0_0_round_999vw)]

            shadow-[0_0_0_0_inset_rgba(5,5,5,0.1),0.05em_-0.05em_0.05em_0_inset_rgba(5,5,5,0.25),0_0_0_0_inset_rgba(5,5,5,0.1),0_0_0.05em_0.2em_inset_rgba(255,255,255,0.25),-0.025em_0.05em_0.1em_0_inset_rgba(255,255,255,1),-0.12em_0.12em_0.12em_inset_rgba(255,255,255,0.25),0.075em_-0.25em_0.25em_0.1em_inset_rgba(5,5,5,0.25)]

            transition-[box-shadow,clip-path,transform]
            duration-300 ease-in-out

            hover:[clip-path:inset(clamp(1px,0.0625em,2px)_round_999vw)]

            hover:shadow-[0.1em_-0.15em_0.05em_inset_rgba(5,5,5,0.75),0.025em_-0.03em_0.05em_0.025em_inset_rgba(5,5,5,0.5),-0.25em_0.25em_0.2em_0_inset_rgba(5,5,5,0.5),0_0_0.05em_0.5em_inset_rgba(255,255,255,0.15),0_0_0_0_inset_rgba(255,255,255,1),-0.12em_0.12em_0.12em_inset_rgba(255,255,255,0.25),0.075em_-0.12em_0.2em_0.1em_inset_rgba(5,5,5,0.25)]
          `)}
        >
          <span
            className={cx(`
              relative z-4 block select-none
              font-medium tracking-tighter

              text-transparent
              text-sm
              bg-clip-text
              bg-[linear-gradient(225deg,rgba(25,25,25,1),rgba(75,75,75,1))]

              [text-shadow:0_0_0.1em_rgba(0,0,0,0.1)]

              transition-transform duration-300
              hover:scale-[0.975]
            `)}
          >
            {children}
          </span>
        </div>
      </div>
    </button>
  );
}
