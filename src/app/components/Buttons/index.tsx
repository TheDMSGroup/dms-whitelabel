"use client";

export const DefaultButton = ({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) => {
  return (
    <button
      onClick={onClick}
      className="bg-[var(--mainColor)] text-white px-6 py-3 rounded-md text-lg cursor-pointer font-medium hover:bg-[var(--secondaryColor)] transition-colors"
    >
      {children}
    </button>
  );
}
