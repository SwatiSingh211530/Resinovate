export default function AvatarInitials({ name, className = 'w-24 h-24', textSize = 'text-2xl sm:text-3xl' }) {
  const initials = name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const colors = [
    'from-[var(--brand)] to-slate-700',
    'from-[var(--accent)] to-teal-700',
    'from-indigo-500 to-indigo-700',
    'from-blue-500 to-blue-700',
  ];

  const colorIndex = name.charCodeAt(0) % colors.length;

  return (
    <div
      className={`${className} rounded-full overflow-hidden shrink-0 ring-2 ring-[var(--brand)] flex items-center justify-center bg-gradient-to-br ${colors[colorIndex]}`}
    >
      <span className={`font-display font-bold text-white ${textSize}`}>
        {initials}
      </span>
    </div>
  );
}
