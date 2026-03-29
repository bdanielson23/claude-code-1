const fmt = (n) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(n);

const timeAgo = (iso) => {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
};

export function PriceDisplay({ prices, refreshing }) {
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-2 gap-2 text-sm">
        <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3">
          <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wider mb-1">New</p>
          <p className={`font-bold text-gray-900 text-lg transition-opacity ${refreshing ? 'opacity-40' : ''}`}>
            {fmt(prices.new.average)}
          </p>
          <p className="text-xs text-gray-400">
            {fmt(prices.new.low)} – {fmt(prices.new.high)}
          </p>
        </div>
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-3">
          <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-1">Used</p>
          <p className={`font-bold text-gray-900 text-lg transition-opacity ${refreshing ? 'opacity-40' : ''}`}>
            {fmt(prices.used.average)}
          </p>
          <p className="text-xs text-gray-400">
            {fmt(prices.used.low)} – {fmt(prices.used.high)}
          </p>
        </div>
      </div>
      <p className="text-xs text-gray-300 text-right">
        Updated {timeAgo(prices.fetchedAt)} · {prices.source}
      </p>
    </div>
  );
}
