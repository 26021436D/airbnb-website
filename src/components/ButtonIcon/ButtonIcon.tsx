import { forwardRef } from "react";
import type { SVGAttributes } from "react";
import "./ButtonIcon.css";

export type ButtonIconType = "profile" | "menu" | "search" | "redirect" | "previous" | "next" | "language" | "share";

export interface ButtonIconProps extends SVGAttributes<SVGSVGElement> {
  type: ButtonIconType;
  size?: number;
}

const glyphs: Record<ButtonIconType, React.ReactNode> = {
  profile: (
    <>
      <path d="M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" strokeWidth="1.5" />
      <circle cx="12" cy="11" r="4" strokeWidth="1.5" />
      <path d="M19 19C17.5423 16.5978 14.9523 15 12 15C9.04774 15 6.45768 16.5978 5 19" strokeWidth="1.5" />
    </>
  ),
  menu: (
    <path d="M3 11.7143H21M3 18.4286H21M3 5H21" strokeWidth="1.5" strokeLinecap="round" />
  ),
  search: (
    <>
      <path d="M14.9163 14.9163L21.1663 21.1663" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M17.0002 9.91681C17.0002 13.8289 13.8289 17.0002 9.91681 17.0002C6.00481 17.0002 2.8335 13.8289 2.8335 9.91681C2.8335 6.00481 6.00481 2.8335 9.91681 2.8335C13.8289 2.8335 17.0002 6.00481 17.0002 9.91681Z" strokeWidth="1.5" />
    </>
  ),
  redirect: (
    <path d="M21.5593 12H2M13.2842 3L21.785 11.475C21.9228 11.6152 22 11.8037 22 12C22 12.1963 21.9228 12.3848 21.785 12.525L13.2842 21" strokeWidth="1.5" />
  ),
  previous: (
    <path d="M16.5 22L6.74673 12.5833C6.58858 12.4276 6.5 12.2181 6.5 12C6.5 11.7819 6.58858 11.5724 6.74673 11.4167L16.5 2" strokeWidth="1.5" />
  ),
  next: (
    <path d="M6 2L16.7286 11.4167C16.9026 11.5724 17 11.7819 17 12C17 12.2181 16.9026 12.4276 16.7286 12.5833L6 22" strokeWidth="1.5" />
  ),
  language: (
    <>
      <path d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3M12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3M12 21C13.864 21 15.375 16.9706 15.375 12C15.375 7.02944 13.864 3 12 3M12 21C10.136 21 8.625 16.9706 8.625 12C8.625 7.02944 10.136 3 12 3M3 12.2812H21" strokeWidth="1.5" />
    </>
  ),
  share: (
    <>
      <path d="M8.9375 11H7C5.89543 11 5 11.8954 5 13V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V13C19 11.8954 18.1046 11 17 11H15.0625" strokeWidth="1.5" strokeLinecap="square" />
      <path d="M12 2.5L12 17.5" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M7 7L11.6465 2.35355C11.8417 2.15829 12.1583 2.15829 12.3536 2.35355L17 7" strokeWidth="1.5" strokeLinecap="square" />
    </>
  ),
};

export const ButtonIcon = forwardRef<SVGSVGElement, ButtonIconProps>(function ButtonIcon(
  { type, size = 24, className, ...rest },
  ref,
) {
  return (
    <svg
      ref={ref}
      className={`ds-button-icon ${className ?? ""}`}
      data-testid="ds-button-icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#222222"
      focusable="false"
      aria-hidden
      {...rest}
    >
      {glyphs[type]}
    </svg>
  );
});
