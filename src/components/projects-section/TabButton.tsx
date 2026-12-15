export const WATER_SHADOW =
  "shadow-[-2px_0_2px_rgba(0,0,0,0.7),inset_-3px_3px_10px_rgba(0,0,0,0.6)]";

interface TabButtonProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
}

export default function TabButton({
  label,
  isActive,
  onClick,
}: TabButtonProps) {
  const base =
    "relative z-0 cursor-pointer rounded-full px-6 py-[0.6rem] text-sm md:text-base font-poppins transition-all duration-300 ease-out";
  const state = isActive
    ? "text-(--secondary-color) font-semibold bg-transparent"
    : "font-normal text-(--text-color) hover:text-(--secondary-color)";

  return (
    <button
      role="tab"
      aria-selected={isActive}
      onClick={onClick}
      className={`${base} ${state}`}
    >
      {label}
    </button>
  );
}