import { forwardRef, useState } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Chips.css";

export interface ChipsProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Force selected state for demo purposes */
  selected?: boolean;
  /** Force focus outline for demo purposes */
  focused?: boolean;
  children?: ReactNode;
}

export const Chips = forwardRef<HTMLButtonElement, ChipsProps>(function Chips(
  { selected: controlledSelected, focused = false, className, children, onClick, ...rest },
  ref,
) {
  const [internalSelected, setInternalSelected] = useState(false);
  
  const isSelected = controlledSelected !== undefined ? controlledSelected : internalSelected;

  const classes = [
    "ds-chips",
    isSelected && "ds-chips--selected",
    focused && "ds-chips--focused",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (controlledSelected === undefined) {
      setInternalSelected((prev) => !prev);
    }
    onClick?.(e);
  };

  return (
    <button
      ref={ref}
      type="button"
      className={classes}
      data-testid="ds-chips"
      onClick={handleClick}
      {...rest}
    >
      {children}
    </button>
  );
});
