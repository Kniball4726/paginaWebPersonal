interface MenuIconProps {
  readonly isOpen: boolean;
}

export function MenuIcon({ isOpen }: MenuIconProps) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      {isOpen ? (
        <path
          d="M4.5 4.5 13.5 13.5M13.5 4.5l-9 9"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M2.5 5h13M2.5 9h13M2.5 13h13"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}
