import { useRef, useState } from 'react';

export function UploadDropzone({ onUpload }) {
  const inputRef = useRef();
  const [dragging, setDragging] = useState(false);

  const handleFiles = (files) => {
    Array.from(files)
      .filter(f => f.type.startsWith('image/'))
      .forEach(onUpload);
  };

  return (
    <div
      className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all duration-200
        ${dragging
          ? 'border-indigo-500 bg-indigo-50 scale-[1.01]'
          : 'border-gray-200 bg-white hover:border-indigo-300 hover:bg-indigo-50/30'
        }`}
      onClick={() => inputRef.current.click()}
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={(e) => { e.preventDefault(); setDragging(false); }}
      onDrop={(e) => { e.preventDefault(); setDragging(false); handleFiles(e.dataTransfer.files); }}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />
      <div className="flex flex-col items-center gap-3 pointer-events-none">
        <div className="w-14 h-14 rounded-2xl bg-indigo-100 flex items-center justify-center text-2xl">
          👟
        </div>
        <div>
          <p className="font-semibold text-gray-700">
            {dragging ? 'Drop to add sneakers' : 'Drop sneaker photos here'}
          </p>
          <p className="text-sm text-gray-400 mt-0.5">or click to browse · JPG, PNG, WebP up to 10 MB</p>
        </div>
      </div>
    </div>
  );
}
