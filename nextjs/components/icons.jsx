export function Icon({ name, size = 22, className }) {
  const paths = {
    pastry: <><path d="M5 15c-1 0-2 1-2 2s1 2 2 2c3 0 4-2 7-2s4 2 7 2c1 0 2-1 2-2s-1-2-2-2l-2-5-3-2h-4l-3 2-2 5Z"/><path d="m7 10 2 7m8-7-2 7m-5-9 1 9m3-9-1 9M5 15l2 2m12-2-2 2"/></>,
    pin: <><path d="M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    bag: <><path d="M5 8h14l1 13H4L5 8Z"/><path d="M9 10V6a3 3 0 1 1 6 0v4"/></>,
    phone: <path d="m7 3 3 4-2 2c1 3 3 5 6 6l2-2 4 3v3c0 1-1 2-2 2C10 21 3 14 3 6c0-1 1-3 2-3h2Z"/>,
    whatsapp: <><path d="M20.5 11.8a8.5 8.5 0 0 1-12.7 7.4L4 20l.9-3.7a8.5 8.5 0 1 1 15.6-4.5Z"/><path d="M9 7.7c-.6 0-1.1.7-1.1 1.5 0 2 2.7 4.8 4.8 5.7 1.5.6 2.8.1 3.1-.6.2-.5.2-.8-.2-1l-1.7-.8c-.3-.2-.5.1-.9.6-.2.3-.5.3-.9.1-1-.5-1.9-1.3-2.5-2.4-.2-.3 0-.5.2-.7.3-.3.5-.5.4-.8l-.7-1.3c-.1-.2-.3-.3-.5-.3Z" fill="currentColor" strokeWidth=".55"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
    plus: <path d="M12 5v14M5 12h14"/>,
    minus: <path d="M5 12h14"/>,
    menu: <path d="M4 7h16M4 12h16M4 17h16"/>,
    close: <path d="m6 6 12 12M6 18 18 6"/>,
    sparkle: <path d="M12 2c.8 6 3.2 8.6 9 10-5.8 1.4-8.2 4-9 10-.8-6-3.2-8.6-9-10 5.8-1.4 8.2-4 9-10Z"/>,
  };

  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
