import { UploadDropzone } from './components/UploadDropzone';
import { SneakerGrid } from './components/SneakerGrid';
import { LoadingSpinner } from './components/LoadingSpinner';
import { useSneakers } from './hooks/useSneakers';

export default function App() {
  const { sneakers, loading, upload, remove, refreshPrice } = useSneakers();

  const pending = sneakers.filter(s => s.status === 'pending').length;

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center gap-3">
          <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center text-lg">
            👟
          </div>
          <div>
            <h1 className="font-bold text-gray-900 leading-none">Sneaker Price Tracker</h1>
            <p className="text-xs text-gray-400 mt-0.5">Auto-identifies & prices your kicks</p>
          </div>
          <div className="ml-auto flex items-center gap-3">
            {pending > 0 && (
              <div className="flex items-center gap-1.5 text-sm text-indigo-600">
                <LoadingSpinner size="sm" />
                <span>{pending} processing</span>
              </div>
            )}
            <span className="text-sm text-gray-400">
              {sneakers.length} {sneakers.length === 1 ? 'sneaker' : 'sneakers'}
            </span>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        <UploadDropzone onUpload={upload} />

        {loading ? (
          <div className="flex justify-center py-20">
            <LoadingSpinner size="lg" />
          </div>
        ) : (
          <SneakerGrid
            sneakers={sneakers}
            onDelete={remove}
            onRefreshPrice={refreshPrice}
          />
        )}
      </main>
    </div>
  );
}
