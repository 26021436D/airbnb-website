import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Callouts.css";

export type CalloutsType = "propertyHighlight" | "cancelation";
export type CalloutIconType = "diamond" | "tags" | "clock";

export interface CalloutsProps extends HTMLAttributes<HTMLDivElement> {
  calloutType?: CalloutsType;
  title?: string;
  message?: ReactNode;
  status?: string;
  statusLabel?: string;
  reason?: string;
  reservationCode?: string;
  iconType?: CalloutIconType;
  icon?: ReactNode;
  showPreview?: boolean;
  previewImage?: string;
}

const DiamondIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden className="ds-callouts__icon-svg">
    <path d="M10.1181 5.3982L5.81728 9.77855C4.76322 10.8521 4.66736 12.5404 5.59312 13.7263L13.7399 24.163C14.9486 25.7113 17.2944 25.6997 18.4877 24.1395L26.4668 13.7071C27.3691 12.5272 27.2723 10.8647 26.239 9.79761L21.9934 5.41309C21.4282 4.82947 20.6506 4.5 19.8382 4.5H12.2588C11.4536 4.5 10.6822 4.82366 10.1181 5.3982Z" fill="#F6D7DF" />
    <path d="M10 2L16.0062 29L22 2" strokeWidth="1.5" stroke="#D03660" />
    <path d="M3.86325 8.35592L8.5846 3.46595C9.10658 2.92533 9.36757 2.65502 9.6748 2.46152C9.94715 2.28999 10.2453 2.1634 10.5579 2.08662C10.9105 2 11.2862 2 12.0377 2H19.9623C20.7138 2 21.0895 2 21.4421 2.08662C21.7547 2.1634 22.0529 2.28999 22.3252 2.46152C22.6324 2.65502 22.8934 2.92533 23.4154 3.46595L28.1367 8.35592C29.1528 9.40829 29.6609 9.93447 29.8784 10.5453C30.0701 11.0837 30.1041 11.6657 29.9763 12.2227C29.8313 12.8547 29.3879 13.4364 28.5011 14.5998L19.8174 25.9919C18.5199 27.6942 17.8711 28.5453 17.0787 28.8506C16.3844 29.1182 15.6156 29.1182 14.9213 28.8506C14.1289 28.5453 13.4801 27.6942 12.1826 25.9919L3.49895 14.5998C2.61215 13.4364 2.16874 12.8547 2.02373 12.2227C1.89591 11.6657 1.92987 11.0837 2.12159 10.5453C2.33913 9.93447 2.84717 9.40829 3.86325 8.35592Z" strokeWidth="1.5" stroke="#D03660" />
    <path d="M2 11.5H30" strokeWidth="1.5" stroke="#D03660" />
  </svg>
);

const TagsIcon = () => (
  <svg width="32" height="32" viewBox="0 0 33 32" fill="none" aria-hidden className="ds-callouts__icon-svg">
    <path d="M2.17719 6.5L2.17718 15.6783C2.17718 16.2821 2.35934 16.8718 2.69986 17.3703L10.8705 29.3331C11.8436 30.7578 13.9151 30.8416 15 29.5" strokeWidth="1.5" strokeLinecap="round" stroke="#D03660" />
    <path d="M20.3218 3.41744L30.4647 13.5848C31.6328 14.7558 31.6328 16.6514 30.4647 17.8223L20.3761 27.9353C19.204 29.1103 17.3005 29.1103 16.1284 27.9353L5.3879 17.1688C4.82686 16.6064 4.51178 15.8445 4.51178 15.0501V5.34143C4.51178 3.66319 5.88848 2.31135 7.56645 2.34193L18.2526 2.53669C19.0305 2.55087 19.7724 2.86666 20.3218 3.41744Z" strokeWidth="1.5" stroke="#D03660" />
    <path d="M6.48157 15.2098V4.6613C6.48157 4.38516 6.70542 4.1613 6.98157 4.1613H18.1704C18.4383 4.1613 18.6951 4.26884 18.883 4.45981L24.2891 9.95203L29.2955 15.0383C29.6798 15.4286 29.6785 16.0555 29.2925 16.4443L24.0805 21.6942L19.0848 26.7196C18.6958 27.111 18.0632 27.1132 17.6714 26.7246L6.77737 15.9198C6.58806 15.732 6.48157 15.4764 6.48157 15.2098Z" fill="#F6D7DF" />
    <circle cx="10.5" cy="8.5" r="1.875" strokeWidth="1.25" stroke="#D03660" />
  </svg>
);

const ClockIcon = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden className="ds-callouts__icon-svg">
    <circle cx="16" cy="16" r="15.25" strokeWidth="1.5" stroke="#D03660" />
    <path d="M28 16C28.5523 16 29.004 16.4484 28.9616 16.999C28.7905 19.2182 28.0519 21.3625 26.8091 23.2224C25.3806 25.3603 23.3503 27.0265 20.9749 28.0104C18.5994 28.9944 15.9856 29.2518 13.4638 28.7502C10.9421 28.2486 8.62569 27.0105 6.80761 25.1924C4.98953 23.3743 3.7514 21.0579 3.24979 18.5362C2.74818 16.0144 3.00563 13.4006 3.98957 11.0251C4.97351 8.64968 6.63975 6.61935 8.77759 5.1909C10.6375 3.94812 12.7818 3.20947 15.001 3.03844C15.5516 2.996 16 3.44772 16 4V15C16 15.5523 16.4477 16 17 16H28Z" fill="#F6D7DF" />
    <path d="M16 6V15.5858C16 15.851 16.1054 16.1054 16.2929 16.2929L23 23" strokeWidth="1.5" strokeLinecap="round" stroke="#D03660" />
  </svg>
);

export const Callouts = forwardRef<HTMLDivElement, CalloutsProps>(function Callouts(
  {
    calloutType = "propertyHighlight",
    title = "",
    message = "",
    status = "",
    statusLabel = "",
    reason = "",
    reservationCode = "",
    iconType = "diamond",
    icon,
    showPreview = false,
    previewImage = "/preview.avif",
    className,
    ...rest
  },
  ref,
) {
  const classes = ["ds-callouts", `ds-callouts--${calloutType}`, className].filter(Boolean).join(" ");

  if (calloutType === "cancelation") {
    return (
      <div ref={ref} className={classes} data-testid="ds-callouts" {...rest}>
        <p className="ds-callouts__cancel-title">{title}</p>
        <div className="ds-callouts__cancel-body">
          <div className="ds-callouts__cancel-image">
            {showPreview && (
              <img
                src={previewImage}
                alt="Property preview"
                className="ds-callouts__cancel-image-preview"
              />
            )}
          </div>
          <div className="ds-callouts__cancel-info">
            {status && <p className={`ds-callouts__cancel-status${status === 'CONFIRMED' ? ' ds-callouts__cancel-status--confirmed' : ''}`}>{status}</p>}
            <div className="ds-callouts__cancel-details">
              {status === 'CANCELED' && reason && <p className="ds-callouts__cancel-reason">{reason}</p>}
              {status === 'CONFIRMED' && <p className="ds-callouts__cancel-name">{statusLabel}</p>}
              {reservationCode && <p className="ds-callouts__cancel-code">{reservationCode}</p>}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const renderIcon = () => {
    if (icon) return icon;
    if (iconType === "tags") return <TagsIcon />;
    if (iconType === "clock") return <ClockIcon />;
    return <DiamondIcon />;
  };

  return (
    <div ref={ref} className={classes} data-testid="ds-callouts" {...rest}>
      <p className="ds-callouts__highlight-text">{message}</p>
      <div className="ds-callouts__highlight-icon">
        {renderIcon()}
      </div>
    </div>
  );
});
