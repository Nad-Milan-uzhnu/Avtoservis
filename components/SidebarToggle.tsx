"use client";

type SidebarToggleProps = {
  isOpen: boolean;
  onToggle: () => void;
};

export default function SidebarToggle({
  isOpen,
  onToggle,
}: SidebarToggleProps) {
  return (
    <button
      onClick={onToggle}
      className="w-full text-center text-gray-300 hover:text-white transition mb-4 cursor-pointer"
      title={isOpen ? "Згорнути меню" : "Розгорнути меню"}
    >
      {isOpen ? "◀ Згорнути" : "▶ Меню"}
    </button>
  );
}