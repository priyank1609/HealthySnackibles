export function UserIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="24"
      height="24"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="8" r="4.2" fill="currentColor" />
      <path
        fill="currentColor"
        d="M4.2 20.2c.7-3.8 3.7-6.2 7.8-6.2s7.1 2.4 7.8 6.2c.1.5-.3 1-.8 1H5c-.5 0-.9-.5-.8-1Z"
      />
    </svg>
  );
}

export function BagIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M7 9h10l.8 11H6.2L7 9Z" />
      <path d="M9.5 9V7.2a2.5 2.5 0 0 1 5 0V9" />
    </svg>
  );
}

export function MapPinIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  );
}

export function PhoneIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M8.2 3.8h2.6l1.1 4.1-1.7 1a11.4 11.4 0 0 0 5 5l1-1.7 4.1 1.1v2.6a1.8 1.8 0 0 1-1.8 1.8A15.2 15.2 0 0 1 3.4 5.6 1.8 1.8 0 0 1 5.2 3.8Z" />
    </svg>
  );
}

export function MailIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="3.2" y="5.2" width="17.6" height="13.6" rx="2" />
      <path d="m4.2 7.2 7.8 6.2 7.8-6.2" />
    </svg>
  );
}

export function ChevronUpIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="m6 14 6-6 6 6" />
    </svg>
  );
}
