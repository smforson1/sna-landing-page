import type { IconName } from "../../data/content";

interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
}

export default function Icon({ name, size = 22, className = "" }: IconProps) {
  const commonProps = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.85,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    className,
  };

  switch (name) {
    case "education":
      return (
        <svg {...commonProps}>
          <path d="M22 10L12 5L2 10L12 15L22 10Z" />
          <path d="M6 12.5V17.5C6 19.2 8.7 20.5 12 20.5C15.3 20.5 18 19.2 18 17.5V12.5" />
          <path d="M22 10V16" />
        </svg>
      );
    case "mentorship":
      return (
        <svg {...commonProps}>
          <circle cx="9" cy="7.5" r="3" />
          <path d="M3 19.5C3 16.5 5.7 14.5 9 14.5C12.3 14.5 15 16.5 15 19.5" />
          <circle cx="17" cy="9" r="2.25" />
          <path d="M16.5 14.8C18.8 15.2 21 16.8 21 19.5" />
        </svg>
      );
    case "skills":
      return (
        <svg {...commonProps}>
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" />
        </svg>
      );
    case "leadership":
      return (
        <svg {...commonProps}>
          <path d="M4 21V5" />
          <path d="M4 5.5H15.5L13.5 9.5L15.5 13.5H4" />
        </svg>
      );
    case "opportunity":
      return (
        <svg {...commonProps}>
          <path d="M7 17L17 7" />
          <path d="M9 7H17V15" />
          <path d="M4 20H20" />
        </svg>
      );
    case "sustainability":
      return (
        <svg {...commonProps}>
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
        </svg>
      );
    case "community":
      return (
        <svg {...commonProps}>
          <path d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z" />
          <path d="M3.6 9H20.4" />
          <path d="M3.6 15H20.4" />
          <path d="M12 3C14.3 5.7 15.5 8.8 15.5 12C15.5 15.2 14.3 18.3 12 21" />
          <path d="M12 3C9.7 5.7 8.5 8.8 8.5 12C8.5 15.2 9.7 18.3 12 21" />
        </svg>
      );
    case "compass":
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="9" />
          <polygon points="15.5 8.5 13.7 13.7 8.5 15.5 10.3 10.3 15.5 8.5" />
        </svg>
      );
    case "camera":
      return (
        <svg {...commonProps}>
          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
          <circle cx="12" cy="13" r="4" />
        </svg>
      );
    case "users":
      return (
        <svg {...commonProps}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "article":
      return (
        <svg {...commonProps}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <path d="M8 13h8" />
          <path d="M8 17h6" />
        </svg>
      );
    case "arrow-right":
      return (
        <svg {...commonProps}>
          <path d="M5 12H19" />
          <path d="M13 6L19 12L13 18" />
        </svg>
      );
    case "menu":
      return (
        <svg {...commonProps}>
          <path d="M4 7H20" />
          <path d="M4 12H20" />
          <path d="M4 17H20" />
        </svg>
      );
    case "close":
      return (
        <svg {...commonProps}>
          <path d="M18 6L6 18" />
          <path d="M6 6L18 18" />
        </svg>
      );
  }
}

