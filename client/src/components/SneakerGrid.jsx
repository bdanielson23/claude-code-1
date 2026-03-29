import { SneakerCard } from './SneakerCard';

export function SneakerGrid({ sneakers, onDelete, onRefreshPrice }) {
  if (sneakers.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-5xl mb-4">👟</p>
        <p className="text-gray-400 font-medium">Your sneaker library is empty</p>
        <p className="text-sm text-gray-300 mt-1">Add a photo above to get started</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
      {sneakers.map(sneaker => (
        <SneakerCard
          key={sneaker.id}
          sneaker={sneaker}
          onDelete={onDelete}
          onRefreshPrice={onRefreshPrice}
        />
      ))}
    </div>
  );
}
