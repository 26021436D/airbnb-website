import { forwardRef, useState, useEffect, useRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { ServiceIcon, type ServiceIconType } from "../ServiceIcon/ServiceIcon";
import "./ServiceTab.css";

export type ServiceTabStatus = "default" | "selected" | "hover";

export interface ServiceTabProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  iconType?: ServiceIconType;
  label?: string;
  status?: ServiceTabStatus;
}

export const ServiceTab = forwardRef<HTMLButtonElement, ServiceTabProps>(function ServiceTab(
  {
    iconType = "all",
    label = "All",
    status: controlledStatus,
    className,
    onClick,
    onMouseEnter,
    onMouseLeave,
    ...rest
  },
  ref,
) {
  const [internalSelected, setInternalSelected] = useState(false);
  const [internalHovered, setInternalHovered] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const resolvedRef = (ref as React.RefObject<HTMLButtonElement>) || buttonRef;

  const isControlled = controlledStatus !== undefined;
  const isSelected = isControlled ? controlledStatus === "selected" : internalSelected;
  const isHovered = internalHovered && !isSelected;

  const status = isControlled
    ? controlledStatus
    : isSelected
      ? "selected"
      : isHovered
        ? "hover"
        : "default";

  useEffect(() => {
    if (!isSelected) return;
    const handleClickOutside = (e: MouseEvent) => {
      const el = resolvedRef.current;
      if (el && !el.contains(e.target as Node)) {
        setInternalSelected(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isSelected, resolvedRef]);

  const classes = [
    "ds-service-tab",
    `ds-service-tab--${status}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      ref={resolvedRef}
      className={classes}
      data-testid="ds-service-tab"
      type="button"
      onClick={(e) => {
        if (!isControlled) {
          setInternalSelected((prev) => !prev);
        }
        onClick?.(e);
      }}
      onMouseEnter={(e) => {
        setInternalHovered(true);
        onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        setInternalHovered(false);
        onMouseLeave?.(e);
      }}
      {...rest}
    >
      <span className="ds-service-tab__icon-wrapper">
        <ServiceIcon type={iconType} />
      </span>
      <span className="ds-service-tab__label">{label}</span>
    </button>
  );
});
