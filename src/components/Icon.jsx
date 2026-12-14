const paths = {
  arrow: <><path d="M5 12h14m-6-6 6 6-6 6" /></>,
  back: <><path d="M19 12H5m6-6-6 6 6 6" /></>,
  diagonal: <><path d="M6 18 18 6M7 6h11v11" /></>,
  down: <><path d="M12 4v15m-6-6 6 6 6-6" /></>,
  up: <><path d="M12 20V5m-6 6 6-6 6 6" /></>,
  rotate: <><path d="M4.6 9a8 8 0 1 1-.2 5M4 4v5.5h5.5" /></>,
  pin: <><path d="M19 10c0 5-7 11-7 11s-7-6-7-11a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.2" /></>,
  menu: <><path d="M3 7h18M3 16h18" /></>,
  close: <><path d="m5 5 14 14m0-14L5 19" /></>,
  plus: <><path d="M12 5v14M5 12h14" /></>,
  minus: <><path d="M5 12h14" /></>,
  react: <>{[0, 60, 120].map((angle) => <ellipse key={angle} cx="12" cy="12" rx="10.6" ry="4" transform={`rotate(${angle} 12 12)`} />)}<circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none" /></>,
  node: <><path d="m12 1.5 9 5.2v10.6l-9 5.2-9-5.2V6.7Z" /><path d="M8.5 15.5v-7l7 7v-7" /></>,
  mongo: <><path d="M12 1.5c-1.6 4-7.5 7.3-6.2 12.7.7 3.1 3.2 5.5 6.2 6.7 3.1-1.7 5.9-4.9 6-8.6.1-4-3.1-7.7-6-10.8Z" fill="currentColor" stroke="none" /><path d="M12 12v10" /></>,
  layers: <><path d="m2 8 10-5 10 5-10 5Zm0 5 10 5 10-5M2 18l10 5 10-5" /></>,
  terminal: <><rect x="2" y="4" width="20" height="16" rx="3" /><path d="m6 9 3 3-3 3m6 0h5" /></>,
  branch: <><circle cx="6" cy="5" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="6" cy="19" r="2.5" /><path d="M6 8v8m0-2c3 0 12-1 12-5" /></>,
  cup: <><path d="M3 9h13v5a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5Zm13 1h2a3 3 0 0 1 0 6h-2M2 22h17M7 6l1-3m3 3 1-3" /></>,
  database: <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v13c0 4 16 4 16 0V5M4 11c0 4 16 4 16 0" /></>,
};

export default function Icon({ name, size = 18 }) {
  return <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}
