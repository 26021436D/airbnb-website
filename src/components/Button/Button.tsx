import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Button.css";

export type ButtonVariant = "primary" | "secondary" | "tertiary";
export type ButtonSize = "small" | "full-width";

const TestIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d="M7.99997 10.1333C9.17818 10.1333 10.1333 9.17821 10.1333 8C10.1333 6.82179 9.17818 5.86667 7.99997 5.86667C6.82176 5.86667 5.86664 6.82179 5.86664 8C5.86664 9.17821 6.82176 10.1333 7.99997 10.1333Z" fill="currentColor"/>
    <path d="M5.99998 1.33334L4.77998 2.66668H2.66665C1.93331 2.66668 1.33331 3.26668 1.33331 4.00001V12C1.33331 12.7333 1.93331 13.3333 2.66665 13.3333H13.3333C14.0666 13.3333 14.6666 12.7333 14.6666 12V4.00001C14.6666 3.26668 14.0666 2.66668 13.3333 2.66668H11.22L9.99998 1.33334H5.99998ZM7.99998 11.3333C6.15998 11.3333 4.66665 9.84001 4.66665 8.00001C4.66665 6.16001 6.15998 4.66668 7.99998 4.66668C9.83998 4.66668 11.3333 6.16001 11.3333 8.00001C11.3333 9.84001 9.83998 11.3333 7.99998 11.3333Z" fill="currentColor"/>
  </svg>
);

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma: Type */
  variant?: ButtonVariant;
  /** Figma: Size */
  size?: ButtonSize;
  /** Figma: Has icon */
  hasIcon?: boolean;
  /** Loading state - shows ellipses animation */
  loading?: boolean;
  /** Force focus outline for demo purposes */
  focused?: boolean;
  children?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "small", hasIcon = false, loading = false, focused = false, className, children, type = "button", ...rest },
  ref,
) {
  const classes = [
    "ds-button",
    `ds-button--${variant}`,
    `ds-button--${size}`,
    hasIcon && "ds-button--hasicon",
    loading && "ds-button--loading",
    focused && "ds-button--focused",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button ref={ref} type={type} className={classes} data-testid="ds-button" disabled={loading || rest.disabled} {...rest}>
      {loading ? (
        <span className="ds-button__loading-ellipses" />
      ) : (
        <>
          {hasIcon && <span className="ds-button__icon"><TestIcon /></span>}
          {children}
        </>
      )}
    </button>
  );
});
