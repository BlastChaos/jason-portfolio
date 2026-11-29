export const Sparkles: React.FC<React.SVGProps<SVGSVGElement>> = (props) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M10 3.5l1.6 4.4a2 2 0 0 0 1.2 1.2L17.2 10.7l-4.4 1.6a2 2 0 0 0-1.2 1.2L10 17.9l-1.6-4.4a2 2 0 0 0-1.2-1.2L2.8 10.7l4.4-1.6a2 2 0 0 0 1.2-1.2z" />
      <path d="M18 14.5l.7 1.8a1 1 0 0 0 .6.6l1.8.7-1.8.7a1 1 0 0 0-.6.6l-.7 1.8-.7-1.8a1 1 0 0 0-.6-.6l-1.8-.7 1.8-.7a1 1 0 0 0 .6-.6z" />
    </svg>
  );
};
