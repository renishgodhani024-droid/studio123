import type { SVGProps } from 'react';

export function MangroveIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 22v-4" />
      <path d="M12 18s-4 4-8 4" />
      <path d="M12 18s4 4 8 4" />
      <path d="M12 14v4" />
      <path d="M12 14s-4-4-8-4" />
      <path d="M12 14s4-4 8-4" />
      <path d="M12 2a5 5 0 0 1 5 5c0 4-5 9-5 9s-5-5-5-9a5 5 0 0 1 5-5z" />
    </svg>
  );
}
