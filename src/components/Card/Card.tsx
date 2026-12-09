import { forwardRef, useState } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import { Button } from "../Button/Button";
import "./Card.css";

interface LineItem {
  label: string;
  amount: string;
  discount?: boolean;
}

export type CardType = "default" | "sleep" | "reservation" | "confirmation" | "discount" | "map";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  cardType?: CardType;
  title?: string;
  subtitle?: string;
  dates?: string;
  price?: string;
  priceUnit?: string;
  originalPrice?: string;
  rating?: number;
  reviews?: number;
  isSuperhost?: boolean;
  lineItems?: LineItem[];
  totalLabel?: string;
  totalAmount?: string;
  showPreview?: boolean;
  previewImage?: string;
  onFavorite?: () => void;
  onReserve?: () => void;
  onClick?: () => void;
  children?: ReactNode;
}

const DotSeparator = () => (
  <svg width="2" height="2" viewBox="0 0 2 2" aria-hidden className="ds-card__dot-sep">
    <circle cx="1" cy="1" r="1" fill="currentColor" />
  </svg>
);

const StarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 13.9913 13.3556" fill="none" aria-hidden className="ds-card__star-icon">
    <path d="M6.54356 0.286448C6.72397 -0.0954823 7.26736 -0.0954828 7.44776 0.286447L9.16868 3.92971C9.24156 4.08402 9.38811 4.19049 9.55739 4.21213L13.5541 4.72298C13.9731 4.77654 14.141 5.29333 13.8335 5.58293L10.9004 8.34545C10.7762 8.46245 10.7202 8.63473 10.7519 8.8024L11.5011 12.7614C11.5797 13.1764 11.1401 13.4958 10.7696 13.2929L7.2359 11.3569C7.08623 11.2749 6.90509 11.2749 6.75543 11.3569L3.22172 13.2929C2.85127 13.4958 2.41166 13.1764 2.4902 12.7614L3.23941 8.8024C3.27114 8.63473 3.21517 8.46245 3.09094 8.34545L0.157779 5.58293C-0.149709 5.29333 0.0182067 4.77654 0.437193 4.72298L4.43394 4.21213C4.60321 4.19049 4.74976 4.08402 4.82264 3.92971L6.54356 0.286448Z" fill="currentColor" />
  </svg>
);

const HeartIcon = ({ active = false, light = false }: { active?: boolean; light?: boolean }) => (
  <span className="ds-card__heart-wrapper">
    <svg width="20" height="20" viewBox="0 0 30 28" fill="none" aria-hidden className="ds-card__heart-icon">
      <path d="M22 0C26.4183 0 30 3.63363 30 8.11594C30 12.5983 27.307 16.0183 23.8 20.2845C20.293 24.5507 16.893 28 15 28C13.107 28 9.4 24.1396 6 20.2845C2.6 16.4294 0 12.5983 0 8.11594C0 3.63363 3.58172 0 8 0C11.9214 0 13.6354 1.68929 15 3.25145C16.3646 1.68929 18.0786 0 22 0Z" fill={active ? "#FF385C" : light ? "#222222" : "#FFFFFF"} fillOpacity={active ? "1" : "1"} />
    </svg>
  </span>
);

const CarouselDots = () => (
  <svg width="49" height="6" viewBox="0 0 49 6" fill="none" aria-hidden className="ds-card__carousel-dots">
    <circle cx="3" cy="3" r="3" fill="white" />
    <circle cx="14" cy="3" r="3" fill="#DDDDDD" />
    <circle cx="25" cy="3" r="3" fill="#DDDDDD" />
    <circle cx="36" cy="3" r="3" fill="#DDDDDD" />
    <circle cx="47" cy="3" r="2" fill="#DDDDDD" />
  </svg>
);

const ClearButtonIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden className="ds-card__clear-icon">
    <circle cx="12" cy="12" r="12" fill="#222222" fillOpacity="0.3" />
    <g clipPath="url(#card-clear-clip)">
      <path d="M15.5 9.205L14.795 8.5L12 11.295L9.205 8.5L8.5 9.205L11.295 12L8.5 14.795L9.205 15.5L12 12.705L14.795 15.5L15.5 14.795L12.705 12L15.5 9.205Z" fill="white" />
    </g>
    <defs>
      <clipPath id="card-clear-clip">
        <rect width="12" height="12" fill="white" transform="translate(6 6)" />
      </clipPath>
    </defs>
  </svg>
);

const MapPin = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden className="ds-card__map-pin-icon">
    <path
      d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
      fill="currentColor"
    />
  </svg>
);

const StrikethroughPrice = ({ price }: { price: string }) => (
  <span className="ds-card__strikethrough">
    <span className="ds-card__strikethrough-text">{price}</span>
    <svg width="100%" height="1" viewBox="0 0 37 1" preserveAspectRatio="none" aria-hidden className="ds-card__strikethrough-line">
      <line x1="0" y1="0.5" x2="37" y2="0.5" stroke="currentColor" strokeWidth="1" />
    </svg>
  </span>
);

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  {
    cardType = "default",
    title = "",
    subtitle = "",
    dates = "",
    price = "",
    priceUnit = "night",
    originalPrice = "",
    rating = 0,
    reviews = 0,
    isSuperhost = false,
    lineItems = [],
    totalLabel = "Total before taxes",
    totalAmount = "",
    showPreview = false,
    previewImage = "/preview.avif",
    onFavorite,
    onReserve,
    onClick,
    className,
    children,
    ...rest
  },
  ref,
) {
  const classes = ["ds-card", `ds-card--${cardType}`, className].filter(Boolean).join(" ");

  const [isFavorite, setIsFavorite] = useState(false);

  const renderFavorite = () => (
    <button
      className={`ds-card__favorite${isFavorite ? " ds-card__favorite--active" : ""}${!showPreview ? " ds-card__favorite--light" : ""}`}
      style={{
        background: isFavorite ? 'rgba(255, 255, 255, 0.9)' : 'rgba(34, 34, 34, 0.45)',
        backdropFilter: 'blur(calc(var(--spacing) * 2)) saturate(160%)',
      }}
      aria-label="Add to favorites"
      onClick={(e) => {
        e.stopPropagation();
        setIsFavorite(!isFavorite);
        onFavorite?.();
      }}
      data-testid="ds-card-favorite"
    >
      <HeartIcon active={isFavorite} light={!showPreview} />
    </button>
  );

  const renderRating = (reviewDisplay?: "parenthesized" | "count") => (
    <div className="ds-card__rating">
      <StarIcon />
      <span className="ds-card__rating-value">{rating.toFixed(2).replace(/0$/, "")}</span>
      {reviewDisplay === "parenthesized" && reviews > 0 && (
        <span className="ds-card__reviews">({reviews})</span>
      )}
      {reviewDisplay === "count" && reviews > 0 && (
        <>
          <DotSeparator />
          <span className="ds-card__reviews-count">{reviews} reviews</span>
        </>
      )}
    </div>
  );

  const handleClick = () => {
    onClick?.();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (onClick && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      onClick();
    }
  };

  if (cardType === "sleep") {
    return (
      <div
        ref={ref}
        className={classes}
        data-testid="ds-card"
        {...(onClick ? { role: "button", tabIndex: 0, onClick: handleClick, onKeyDown: handleKeyDown } : {})}
        {...rest}
      >
        <div className="ds-card__image">
          {showPreview && (
            <img
              src={previewImage}
              alt="Bedroom preview"
              className="ds-card__image-preview"
            />
          )}
        </div>
        <div className="ds-card__content">
          <p className="ds-card__sleep-title">{title}</p>
          <p className="ds-card__sleep-subtitle">{subtitle}</p>
        </div>
      </div>
    );
  }

  if (cardType === "reservation") {
    return (
      <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
        <div className="ds-card__reservation-header">
          <div className="ds-card__price-header">
            {originalPrice && <StrikethroughPrice price={originalPrice} />}
            <div className="ds-card__current-price">
              <span className="ds-card__price-value">{price}</span>
              <span className="ds-card__price-unit">{priceUnit}</span>
            </div>
          </div>
          <div className="ds-card__rating-row">
            {renderRating()}
            <DotSeparator />
            <span className="ds-card__reviews-count">{reviews} reviews</span>
          </div>
        </div>
        <div className="ds-card__trip-details">
          <div className="ds-card__trip-cell ds-card__trip-cell--checkin">
            <p className="ds-card__trip-label">CHECK-IN</p>
            <p className="ds-card__trip-value">{dates.split("/")[0] || "2/6/2023"}</p>
          </div>
          <div className="ds-card__trip-cell ds-card__trip-cell--checkout">
            <p className="ds-card__trip-label">CHECKOUT</p>
            <p className="ds-card__trip-value">{dates.split("/")[1] || "2/11/2023"}</p>
          </div>
          <div className="ds-card__trip-cell ds-card__trip-cell--guests">
            <p className="ds-card__trip-label">GUESTS</p>
            <p className="ds-card__trip-value">{subtitle || "1 guest"}</p>
          </div>
        </div>
        <div className="ds-card__reserve-btn">
          <Button
            variant="primary"
            size="full-width"
            onClick={(e) => {
              (e as React.MouseEvent).stopPropagation();
              onReserve?.();
            }}
          >
            Reserve
          </Button>
        </div>
        <p className="ds-card__note">You won't be charged yet</p>
        <div className="ds-card__line-items">
          {lineItems.map((item, i) => (
            <div key={i} className="ds-card__line-item">
              <span className="ds-card__line-label">{item.label}</span>
              <span className={item.discount ? "ds-card__line-amount--discount" : "ds-card__line-amount"}>
                {item.amount}
              </span>
            </div>
          ))}
        </div>
        <div className="ds-card__divider" />
        <div className="ds-card__total">
          <span className="ds-card__total-label">{totalLabel}</span>
          <span className="ds-card__total-amount">{totalAmount}</span>
        </div>
      </div>
    );
  }

  if (cardType === "confirmation") {
    return (
      <div
        ref={ref}
        className={classes}
        data-testid="ds-card"
        {...(onClick ? { role: "button", tabIndex: 0, onClick: handleClick, onKeyDown: handleKeyDown } : {})}
        {...rest}
      >
        {renderFavorite()}
        <div className="ds-card__confirmation-layout">
          <div className="ds-card__confirmation-image" />
          <div className="ds-card__confirmation-details">
            <p className="ds-card__confirmation-type">{subtitle}</p>
            <h3 className="ds-card__confirmation-title">{title}</h3>
            <div className="ds-card__confirmation-meta">
              {renderRating()}
              <DotSeparator />
              {isSuperhost && (
                <div className="ds-card__superhost-badge">
                  <span className="ds-card__superhost-icon" />
                  <span className="ds-card__superhost-text">Superhost</span>
                </div>
              )}
            </div>
            <p className="ds-card__confirmation-protection">
              Your booking is protected by
            </p>
          </div>
        </div>
        <div className="ds-card__divider" />
        <h4 className="ds-card__price-details-title">Price details</h4>
        <div className="ds-card__line-items">
          {lineItems.map((item, i) => (
            <div key={i} className="ds-card__line-item">
              <span className="ds-card__line-label">{item.label}</span>
              <span className={item.discount ? "ds-card__line-amount--discount" : "ds-card__line-amount"}>
                {item.amount}
              </span>
            </div>
          ))}
        </div>
        <div className="ds-card__divider" />
        <div className="ds-card__total">
          <span className="ds-card__total-label">{totalLabel}</span>
          <span className="ds-card__total-amount">{totalAmount}</span>
        </div>
      </div>
    );
  }

  if (cardType === "discount") {
    return (
      <div
        ref={ref}
        className={classes}
        data-testid="ds-card"
        {...(onClick ? { role: "button", tabIndex: 0, onClick: handleClick, onKeyDown: handleKeyDown } : {})}
        {...rest}
      >
        <div className="ds-card__image">
          {showPreview && (
            <img
              src={previewImage}
              alt="Property preview"
              className="ds-card__image-preview"
            />
          )}
          {isSuperhost && (
            <div className="ds-card__superhost-badge">
              <span className="ds-card__superhost-text">Superhost</span>
            </div>
          )}
          {renderFavorite()}
        </div>
        <div className="ds-card__dots-rating">
          <CarouselDots />
          {renderRating()}
        </div>
        <div className="ds-card__content">
          <div className="ds-card__price-row">
            {originalPrice && <StrikethroughPrice price={originalPrice} />}
            <span className="ds-card__price-value">{price}</span>
            <span className="ds-card__price-unit"> {priceUnit}</span>
          </div>
          <div className="ds-card__info">
            <p className="ds-card__title">{title}</p>
            <p className="ds-card__subtitle">{subtitle}</p>
            {dates && <p className="ds-card__dates">{dates}</p>}
          </div>
        </div>
      </div>
    );
  }

  if (cardType === "map") {
    return (
      <div
        ref={ref}
        className={classes}
        data-testid="ds-card"
        {...(onClick ? { role: "button", tabIndex: 0, onClick: handleClick, onKeyDown: handleKeyDown } : {})}
        {...rest}
      >
        <div className="ds-card__image ds-card__image--full">
          <div className="ds-card__map-pin-wrapper">
            <MapPin />
          </div>
        </div>
        {renderFavorite()}
        <div className="ds-card__map-clear">
          <ClearButtonIcon />
        </div>
        <CarouselDots />
        <div className="ds-card__map-panel">
          <div className="ds-card__map-info">
            <p className="ds-card__map-title">{title}</p>
            <div className="ds-card__map-price-row">
              <span className="ds-card__price-value">{price}</span>
              <span className="ds-card__price-unit"> {priceUnit}</span>
              <DotSeparator />
              <span className="ds-card__map-dates">{dates}</span>
            </div>
          </div>
          <div className="ds-card__rating">
            <StarIcon />
            <span className="ds-card__rating-value">{rating.toFixed(2).replace(/0$/, "")}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={classes}
      data-testid="ds-card"
      {...(onClick ? { role: "button", tabIndex: 0, onClick: handleClick, onKeyDown: handleKeyDown } : {})}
      {...rest}
    >
      <div className="ds-card__image">
        {showPreview && (
          <img
            src={previewImage}
            alt="Property preview"
            className="ds-card__image-preview"
          />
        )}
        {renderFavorite()}
      </div>
      <div className="ds-card__dots-rating">
        <CarouselDots />
        {renderRating()}
      </div>
      <div className="ds-card__content">
        <div className="ds-card__price-row">
          <span className="ds-card__price-value">{price}</span>
          <span className="ds-card__price-unit"> {priceUnit}</span>
        </div>
        <div className="ds-card__info">
          <p className="ds-card__title">{title}</p>
          <p className="ds-card__subtitle">{subtitle}</p>
          {dates && <p className="ds-card__dates">{dates}</p>}
        </div>
      </div>
    </div>
  );
});
