import { PriceDisplay } from './PriceDisplay';
import { LoadingSpinner } from './LoadingSpinner';

const ConfidenceBadge = ({ confidence }) => {
  const colors = {
    high: 'bg-emerald-100 text-emerald-700',
    medium: 'bg-yellow-100 text-yellow-700',
    low: 'bg-red-100 text-red-600',
  };
  return (
    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${colors[confidence] ?? colors.low}`}>
      {confidence} confidence
    </span>
  );
};

export function SneakerCard({ sneaker, onDelete, onRefreshPrice }) {
  const { id, imageUrl, status, identification, prices, _refreshing, errorMessage } = sneaker;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col hover:shadow-md transition-shadow duration-200">
      {/* Image area */}
      <div className="relative aspect-square bg-gradient-to-br from-gray-50 to-gray-100">
        <img
          src={imageUrl}
          alt={identification?.model ?? 'Sneaker'}
          className="w-full h-full object-contain p-4"
        />

        {status === 'pending' && (
          <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center gap-2">
            <LoadingSpinner />
            <p className="text-sm font-medium text-gray-500">Identifying sneaker...</p>
          </div>
        )}

        {status === 'error' && (
          <div className="absolute top-3 right-3">
            <span className="bg-red-500 text-white text-xs font-medium px-2.5 py-1 rounded-full">
              Error
            </span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col gap-3 flex-1">
        {status === 'identified' && identification ? (
          <>
            <div>
              <div className="flex items-center justify-between gap-2 mb-1">
                <p className="text-xs font-bold text-indigo-500 uppercase tracking-wider">
                  {identification.brand ?? 'Unknown Brand'}
                </p>
                {identification.confidence && (
                  <ConfidenceBadge confidence={identification.confidence} />
                )}
              </div>
              <h3 className="font-bold text-gray-900 leading-tight">
                {identification.model ?? 'Unknown Model'}
              </h3>
              {identification.colorway && (
                <p className="text-sm text-gray-500 mt-0.5">{identification.colorway}</p>
              )}
              {identification.year && (
                <p className="text-xs text-gray-400 mt-0.5">{identification.year}</p>
              )}
            </div>

            {prices && <PriceDisplay prices={prices} refreshing={_refreshing} />}
          </>
        ) : status === 'pending' ? (
          <div className="space-y-2 animate-pulse">
            <div className="h-3 bg-gray-100 rounded w-1/3" />
            <div className="h-4 bg-gray-100 rounded w-2/3" />
            <div className="h-3 bg-gray-100 rounded w-1/2" />
            <div className="grid grid-cols-2 gap-2 mt-2">
              <div className="h-16 bg-gray-100 rounded-xl" />
              <div className="h-16 bg-gray-100 rounded-xl" />
            </div>
          </div>
        ) : (
          <div className="text-sm text-red-500">
            <p className="font-medium">Could not identify sneaker</p>
            {errorMessage && <p className="text-xs mt-1 text-red-400">{errorMessage}</p>}
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-3 mt-auto pt-2 border-t border-gray-50">
          {status === 'identified' && (
            <button
              onClick={() => onRefreshPrice(id)}
              disabled={_refreshing}
              className="text-xs font-medium text-indigo-500 hover:text-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center gap-1"
            >
              {_refreshing ? (
                <>
                  <LoadingSpinner size="sm" />
                  <span>Refreshing...</span>
                </>
              ) : (
                'Refresh prices'
              )}
            </button>
          )}
          <button
            onClick={() => onDelete(id)}
            className="text-xs font-medium text-gray-300 hover:text-red-500 transition-colors ml-auto"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}
