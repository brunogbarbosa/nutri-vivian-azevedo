import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function ArrowIcon(props: IconProps) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M5 12h14m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowUpRight(props: IconProps) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M6 18 18 6M6 6h12v12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LeafIcon(props: IconProps) {
  return (
    <svg
      width="28"
      height="32"
      viewBox="0 0 32 38"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M27 3C9 3 1 15 9 25c8 9 22-1 18-22Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M4 35 24 8M13 24l-1-9m6 2 7-1"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MotionIcon(props: IconProps) {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 38 38"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path
        d="m7 27 8-14 8 13 8-17M5 20h28M5 32h28"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="15" cy="7" r="3" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="17.5" cy="6.7" r="1" fill="currentColor" />
    </svg>
  );
}

export function WhatsappIcon(props: IconProps) {
  return (
    <svg
      width="23"
      height="23"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M20.7 11.7a8.7 8.7 0 0 1-13 7.6L3 20.5l1.3-4.6A8.7 8.7 0 1 1 20.7 11.7Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 7.8c.4-.3.8 1.1 1.1 1.6.2.4-.5.9-.7 1.2.6 1.5 1.7 2.6 3.2 3.2.4-.2.8-1 1.2-.7l1.7.9c.5.3.1 1.2-.2 1.5-1.5 1.6-5-.7-6.4-2.2-1.7-1.8-2.5-4.3-1-5.5.3-.2.7-.3 1.1 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Monogram(props: IconProps) {
  return (
    <svg width="48" height="48" viewBox="0 0 64 64" fill="none" aria-hidden="true" {...props}>
      <path d="M10 54V26c0-11 9-20 22-20s22 9 22 20v28" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity=".55" />
      <path d="M15 21l7.5 23L30 21" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M34 44l7.5-23L49 44M37.2 35h8.6" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="32" cy="56" r="2.2" fill="currentColor" opacity=".8" />
    </svg>
  );
}
