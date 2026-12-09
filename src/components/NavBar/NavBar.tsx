import "./NavBar.css";
import { ButtonIcon } from "../ButtonIcon/ButtonIcon";
import { useState } from "react";

function AirbnbLogo() {
  return (
    <svg width="102" height="32" viewBox="0 0 102 32" fill="none" aria-hidden className="ds-navbar__logo-svg">
      <g clipPath="url(#logo-clip)">
        <path d="M43.6849 13.5728C42.6202 12.2642 41.1642 11.6129 39.4462 11.6129C36.051 11.6129 33.4987 14.3021 33.4987 17.9258C33.4987 21.5494 36.051 24.2387 39.4462 24.2387C41.1642 24.2387 42.6202 23.5873 43.6849 22.2787L43.8673 23.8968H46.4652V11.9547H43.8673L43.6849 13.5728ZM40.0162 21.7545C37.8578 21.7545 36.3015 20.1914 36.3015 17.9258C36.3015 15.6602 37.8578 14.097 40.0162 14.097C42.1742 14.097 43.7077 15.683 43.7077 17.9258C43.7077 20.1686 42.197 21.7545 40.0162 21.7545ZM48.4021 23.8968H51.1596V11.9547H48.4021V23.8968ZM27.7332 19.7034C25.5911 15.0314 23.244 10.291 20.8512 5.61906C20.4182 4.75302 19.5979 3.08933 18.8686 2.20052C17.8204 0.924263 16.2708 0.240555 14.6984 0.240555C13.126 0.240555 11.5764 0.924263 10.5281 2.20052C9.79893 3.08933 8.97854 4.75302 8.54555 5.61906C6.15279 10.291 3.80562 15.0314 1.66353 19.7034C1.39007 20.3188 0.72921 21.7773 0.478541 22.4382C0.182294 23.2359 0.0227763 24.1019 0.0227763 24.968C0.0227763 28.7283 2.96244 31.7594 6.88202 31.7594C10.118 31.7594 12.693 29.6855 14.6984 27.5204C16.7037 29.6855 19.2788 31.7594 22.5147 31.7594C26.4343 31.7594 29.3968 28.7283 29.3968 24.968C29.3968 24.1019 29.2145 23.2359 28.9182 22.4382C28.6676 21.7773 28.0067 20.3188 27.7332 19.7034ZM14.6984 23.8968C13.0804 21.8001 11.5764 19.202 11.5764 17.1053C11.5764 15.0086 13.0576 13.9603 14.6984 13.9603C16.3391 13.9603 17.8432 15.077 17.8432 17.1053C17.8432 19.1337 16.3163 21.8001 14.6984 23.8968ZM22.5147 29.412C20.1183 29.412 18.0628 27.7361 16.2423 25.7223C18.1194 23.3809 20.1903 20.066 20.1903 17.1053C20.1903 13.6184 17.4785 11.6129 14.6984 11.6129C11.9182 11.6129 9.22922 13.6184 9.22922 17.1053C9.22922 20.0653 11.2856 23.379 13.1561 25.7205C11.3353 27.7351 9.27911 29.412 6.88202 29.412C4.28418 29.412 2.36996 27.4293 2.36996 24.968C2.36996 24.3754 2.46111 23.8285 2.66621 23.2587C2.8713 22.7345 3.53215 21.2759 3.80562 20.7062C5.94771 16.0342 8.24932 11.3394 10.6421 6.66741C11.0751 5.80137 11.8043 4.3656 12.3512 3.70467C12.9437 2.97538 13.7641 2.58795 14.6984 2.58795C15.6327 2.58795 16.4531 2.97538 17.0456 3.70467C17.5925 4.3656 18.3217 5.80137 18.7547 6.66741C21.1474 11.3394 23.449 16.0342 25.5911 20.7062C25.8646 21.2759 26.5255 22.7345 26.7305 23.2587C26.9357 23.8285 27.0496 24.3754 27.0496 24.968C27.0496 27.4293 25.1126 29.412 22.5147 29.412ZM96.0294 11.6129C94.3108 11.6129 92.822 12.2911 91.7681 13.5728V6.84972H89.0106V23.8968H91.6086L91.7909 22.2787C92.8557 23.5873 94.3117 24.2387 96.0294 24.2387C99.4249 24.2387 101.977 21.5494 101.977 17.9258C101.977 14.3021 99.4249 11.6129 96.0294 11.6129ZM95.4597 21.7545C93.2789 21.7545 91.7681 20.1686 91.7681 17.9258C91.7681 15.683 93.2789 14.097 95.4597 14.097C97.6409 14.097 99.1744 15.6602 99.1744 17.9258C99.1744 20.1914 97.6181 21.7545 95.4597 21.7545ZM82.6299 11.6129C80.8445 11.6129 79.5998 12.4397 78.8928 13.5728L78.7104 11.9547H76.1125V23.8968H78.87V16.9914C78.87 15.3049 80.1232 14.097 81.8552 14.097C83.4959 14.097 84.4303 15.2137 84.4303 17.1281V23.8968H87.1878V16.7863C87.1878 13.5956 85.433 11.6129 82.6299 11.6129ZM55.8767 13.664L55.6943 11.9547H53.0964V23.8968H55.8539V17.8802C55.8539 15.7835 57.1299 14.4389 59.2494 14.4389C59.7051 14.4389 60.1607 14.4844 60.5255 14.5984V11.9547C60.1835 11.818 59.7507 11.7724 59.2722 11.7724C57.8267 11.7724 56.6015 12.5272 55.8767 13.664ZM68.7977 11.6129C67.0789 11.6129 65.5901 12.2911 64.5362 13.5728V6.84972H61.7787V23.8968H64.3766L64.559 22.2787C65.6237 23.5873 67.0798 24.2387 68.7977 24.2387C72.1929 24.2387 74.7452 21.5494 74.7452 17.9258C74.7452 14.3021 72.1929 11.6129 68.7977 11.6129ZM68.2278 21.7545C66.0469 21.7545 64.5362 20.1686 64.5362 17.9258C64.5362 15.683 66.0469 14.097 68.2278 14.097C70.4089 14.097 71.9424 15.6602 71.9424 17.9258C71.9424 20.1914 70.3861 21.7545 68.2278 21.7545ZM49.7807 6.84972C48.7928 6.84972 47.992 7.65079 47.992 8.63876C47.992 9.62672 48.7928 10.4278 49.7807 10.4278C50.7688 10.4278 51.5696 9.62672 51.5696 8.63876C51.5696 7.65079 50.7688 6.84972 49.7807 6.84972Z" fill="var(--color-primary-02)"/>
      </g>
      <defs>
        <clipPath id="logo-clip">
          <rect width="102" height="32" fill="white"/>
        </clipPath>
      </defs>
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg width="24" height="1.5" viewBox="0 0 24 1.5" fill="none" aria-hidden>
      <line x1="0" y1="0.75" x2="24" y2="0.75" strokeWidth="1.5" stroke="var(--color-shade-02)" />
    </svg>
  );
}

function NavSearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 15.7496 15.7496" fill="none" aria-hidden className="ds-navbar__search-icon">
      <path d="M10.8749 10.8749L12.8123 12.8123L14.7496 14.7496" strokeWidth="2" strokeLinecap="round" stroke="white" />
      <path d="M11.625 6.31248C11.625 9.24653 9.24653 11.625 6.31248 11.625C3.37848 11.625 1 9.24653 1 6.31248C1 3.37848 3.37848 1 6.31248 1C9.24653 1 11.625 3.37848 11.625 6.31248Z" strokeWidth="2" stroke="white" />
    </svg>
  );
}

export type NavBarVariant = "main" | "stays" | "expanded";

type NavBarProps = {
  variant?: NavBarVariant;
  hideSearch?: boolean;
  hidden?: boolean;
  onSearch?: () => void;
  onFieldClick?: (field: string) => void;
  onHostClick?: () => void;
  onMenuClick?: () => void;
  onProfileClick?: () => void;
};

export default function NavBar({ variant = "main", hideSearch = false, hidden = false, onSearch, onFieldClick, onHostClick, onMenuClick, onProfileClick }: NavBarProps) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [profileClosing, setProfileClosing] = useState(false);

  const toggleProfile = () => {
    if (profileOpen) {
      setProfileClosing(true);
      setTimeout(() => {
        setProfileOpen(false);
        setProfileClosing(false);
      }, 600);
    } else {
      setProfileOpen(true);
      setProfileClosing(false);
    }
  };

  const closeProfile = () => {
    if (profileOpen) {
      setProfileClosing(true);
      setTimeout(() => {
        setProfileOpen(false);
        setProfileClosing(false);
      }, 600);
    }
  };
  if (variant === "stays") {
    return (
      <nav className="ds-navbar ds-navbar--stays" data-testid="ds-navbar">
        <div className="ds-navbar__search-fields">
          <button className="ds-navbar__field" onClick={() => onFieldClick?.("where")} type="button">
            <span className="ds-navbar__field-text">Anywhere</span>
          </button>
          <div className="ds-navbar__separator">
            <ChevronIcon />
          </div>
          <button className="ds-navbar__field" onClick={() => onFieldClick?.("checkin")} type="button">
            <span className="ds-navbar__field-text">Any week</span>
          </button>
          <div className="ds-navbar__separator">
            <ChevronIcon />
          </div>
          <button className="ds-navbar__field" onClick={() => onFieldClick?.("guests")} type="button">
            <span className="ds-navbar__field-text ds-navbar__field-text--muted">Add guests</span>
          </button>
        </div>
        <button
          className="ds-navbar__search-btn"
          aria-label="Search"
          onClick={onSearch}
          data-testid="ds-navbar-search-btn"
          type="button"
        >
          <NavSearchIcon />
        </button>
      </nav>
    );
  }

  if (variant === "expanded") {
    return (
      <nav className={`ds-navbar ds-navbar--expanded${hidden ? " ds-navbar--hidden" : ""}`} data-testid="ds-navbar">
        <div className="ds-navbar__expanded-fields">
          <button className="ds-navbar__expanded-field ds-navbar__expanded-field--first" onClick={() => onFieldClick?.("where")} type="button">
            <span className="ds-navbar__expanded-label">Where</span>
            <span className="ds-navbar__expanded-subtitle">Search destinations</span>
          </button>
          <button className="ds-navbar__expanded-field" onClick={() => onFieldClick?.("checkin")} type="button">
            <span className="ds-navbar__expanded-label">Check-in</span>
            <span className="ds-navbar__expanded-subtitle">Add dates</span>
          </button>
          <button className="ds-navbar__expanded-field" onClick={() => onFieldClick?.("checkout")} type="button">
            <span className="ds-navbar__expanded-label">Check-out</span>
            <span className="ds-navbar__expanded-subtitle">Add dates</span>
          </button>
          <button className="ds-navbar__expanded-field ds-navbar__expanded-field--last" onClick={() => onFieldClick?.("guests")} type="button">
            <span className="ds-navbar__expanded-label">Who</span>
            <span className="ds-navbar__expanded-subtitle">Add guests</span>
          </button>
        </div>
        <button
          className="ds-navbar__search-btn ds-navbar__search-btn--expanded"
          aria-label="Search"
          onClick={onSearch}
          data-testid="ds-navbar-search-btn"
          type="button"
        >
          <span className="ds-navbar__search-btn-text">Search here</span>
          <NavSearchIcon />
        </button>
      </nav>
    );
  }

  return (
    <nav className="ds-navbar ds-navbar--main" data-testid="ds-navbar">
      <div className="ds-navbar__logo">
        <button
          type="button"
          className="ds-navbar__logo-btn"
          onClick={() => {
            window.history.pushState({}, "", "/");
            window.dispatchEvent(new PopStateEvent("popstate"));
          }}
          aria-label="Go to homepage"
        >
          <AirbnbLogo />
        </button>
      </div>

      <div className={`ds-navbar__search ${hideSearch ? "ds-navbar__search--hidden" : ""}`}>
        <div className="ds-navbar__search-fields">
          <button className="ds-navbar__field" onClick={() => onFieldClick?.("where")} type="button">
            <span className="ds-navbar__field-text">Anywhere</span>
          </button>
          <div className="ds-navbar__separator">
            <ChevronIcon />
          </div>
          <button className="ds-navbar__field" onClick={() => onFieldClick?.("checkin")} type="button">
            <span className="ds-navbar__field-text">Any week</span>
          </button>
          <div className="ds-navbar__separator">
            <ChevronIcon />
          </div>
          <button className="ds-navbar__field" onClick={() => onFieldClick?.("guests")} type="button">
            <span className="ds-navbar__field-text ds-navbar__field-text--muted">Add guests</span>
          </button>
        </div>
        <button
          className="ds-navbar__search-btn"
          aria-label="Search"
          onClick={onSearch}
          data-testid="ds-navbar-search-btn"
          type="button"
        >
          <NavSearchIcon />
        </button>
      </div>

      <div className="ds-navbar__user">
        <button className="ds-navbar__host-link" type="button" onClick={onHostClick}>
          Become a Host
        </button>
        <div className="ds-navbar__user-icons">
          <span className="ds-navbar__icon-btn" aria-hidden>
            <ButtonIcon type="language" />
          </span>
          <button className="ds-navbar__icon-btn" type="button" aria-label="Menu" onClick={onMenuClick} data-testid="ds-navbar-menu">
            <ButtonIcon type="menu" />
          </button>
          <div className="ds-navbar__profile-dropdown">
            <button className="ds-navbar__icon-btn" type="button" aria-label="Profile" onClick={toggleProfile} data-testid="ds-navbar-profile">
              <ButtonIcon type="profile" />
            </button>
            {profileOpen && (
              <div className={`ds-navbar__profile-menu-wrapper${profileClosing ? ' ds-navbar__profile-menu-wrapper--closing' : ''}`}>
                <div className={`ds-navbar__profile-menu${profileClosing ? ' ds-navbar__profile-menu--closing' : ''}`}>
                  <ul className="ds-navbar__profile-menu-list">
                    <li className="ds-navbar__profile-menu-item" onClick={() => { closeProfile(); onProfileClick?.(); }}>Log in</li>
                    <li className="ds-navbar__profile-menu-item" onClick={() => { closeProfile(); onProfileClick?.(); }}>Sign up</li>
                    <li className="ds-navbar__profile-menu-item" onClick={() => { closeProfile(); onProfileClick?.(); }}>Airbnb your home</li>
                    <li className="ds-navbar__profile-menu-item" onClick={() => { closeProfile(); onProfileClick?.(); }}>Help</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
