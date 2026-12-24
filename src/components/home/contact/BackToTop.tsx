import { useTravel } from "@/components/core/Flood";

export function BackToTop() {
  const travel = useTravel();
  return (
    <button
      type="button"
      onClick={(e) => travel(e, "")}
      className="-mr-3 inline-flex h-11 cursor-pointer items-center px-3 underline decoration-transparent underline-offset-4 transition-colors duration-200 hover:text-ink hover:decoration-current"
    >
      Başa dön
    </button>
  );
}
