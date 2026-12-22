type IconProps = {
  className?: string;
};

export function FlowArrow({ className }: IconProps) {
  return (
    <svg className={className} width="28" height="14" viewBox="0 0 28 14" aria-hidden="true">
      <path
        d="M1 7h22M17 1.5 24.5 7 17 12.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function QuoteMark({ className }: IconProps) {
  return (
    <svg className={className} width="28" height="22" viewBox="0 0 28 22" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12.2 22H0V11.6C0 4.8 3.7.6 11.1 0v4.4C7.6 5.4 6.1 7.6 6 11h6.2V22Zm15.8 0H15.8V11.6C15.8 4.8 19.5.6 26.9 0v4.4c-3.5 1-5 3.2-5.1 6.6h6.2V22Z"
      />
    </svg>
  );
}

export function EyeIcon({ className }: IconProps) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M2.5 12S6.2 6.5 12 6.5 21.5 12 21.5 12 17.8 17.5 12 17.5 2.5 12 2.5 12Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="12" cy="12" r="2.4" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function FeedbackIcon({ className }: IconProps) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M5 6.5h14v9H8.2L5 18.2V6.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M8 10.2h8M8 13h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function GuidanceIcon({ className }: IconProps) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 20.5v-8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M12 4.5 18 8.2 12 11.8V4.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M12 7.2 6.5 10.4 12 13.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CheckIcon({ className }: IconProps) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="7.25" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M6.5 10.2 8.8 12.5 13.5 7.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
