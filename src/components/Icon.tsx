import type React from "react";
export function Icon({
  name,
  ...props
}: { name: string } & React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      {...props}
      aria-hidden="true"
    >
      {name === "bag" ? (
        <>
          <path d="M5 7h14l1 14H4L5 7Z" />
          <path d="M9 8V6a3 3 0 0 1 6 0v2" />
        </>
      ) : name === "heart" ? (
        <path d="M20.3 5.7a5 5 0 0 0-7.1 0L12 7l-1.2-1.3a5 5 0 0 0-7.1 7.1L12 21l8.3-8.2a5 5 0 0 0 0-7.1Z" />
      ) : name === "search" ? (
        <>
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m16 16 5 5" />
        </>
      ) : name === "close" ? (
        <path d="m5 5 14 14M19 5 5 19" />
      ) : name === "menu" ? (
        <path d="M3 8h18M3 16h18" />
      ) : name === "plus" ? (
        <path d="M12 5v14M5 12h14" />
      ) : (
        <path d="M3 12h17m-6-6 6 6-6 6" />
      )}
    </svg>
  );
}
