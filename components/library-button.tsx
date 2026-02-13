import { cn } from "@/lib/utils";

type LibraryButtonProps = {
  onClick: () => void;
  variant: "add" | "remove" | "edit";
  children: React.ReactNode;
};

export function LibraryButton({
  onClick,
  variant,
  children,
}: LibraryButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-4 py-2 rounded-md text-white font-medium transition-colors cursor-pointer",
        {
          "bg-blue-600 hover:bg-blue-700": variant === "add",
          "bg-red-600 hover:bg-red-700": variant === "remove",
          "bg-amber-600 hover:bg-amber-700": variant === "edit",
        }
      )}
    >
      {children}
    </button>
  );
}
