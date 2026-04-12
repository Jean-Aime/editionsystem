import React, { useState, useId } from 'react';
import { Upload, Image as ImageIcon } from 'lucide-react';
import { uploadService } from '../../services/api';

interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  hint?: string;
  placeholder?: string;
}

const ImageUploadField: React.FC<ImageUploadFieldProps> = ({
  label,
  value,
  onChange,
  hint,
  placeholder = 'https://...',
}) => {
  const [mode, setMode] = useState<'upload' | 'url'>('upload');
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const uid = useId();
  const inputId = `img-upload-${uid}`;

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setUploading(true);
      setError('');
      const response = await uploadService.uploadImage(file);
      onChange(response.data.url);
    } catch (err: any) {
      setError('Upload failed: ' + err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <label className="block text-[10px] font-montserrat tracking-widest text-stone-400 uppercase mb-2">
        {label}
      </label>

      {/* Mode Toggle */}
      <div className="flex items-center gap-2 mb-3">
        <button
          type="button"
          onClick={() => setMode('upload')}
          className={`px-3 py-1.5 text-[9px] font-montserrat tracking-widest uppercase transition-all ${
            mode === 'upload' ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
          }`}
        >
          <Upload size={9} className="inline mr-1" />
          Upload
        </button>
        <button
          type="button"
          onClick={() => setMode('url')}
          className={`px-3 py-1.5 text-[9px] font-montserrat tracking-widest uppercase transition-all ${
            mode === 'url' ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
          }`}
        >
          <ImageIcon size={9} className="inline mr-1" />
          URL
        </button>
      </div>

      {/* Upload Input */}
      {mode === 'upload' ? (
        <div className="border-2 border-dashed border-stone-300 rounded p-4 text-center hover:border-stone-400 transition-colors">
          <input
            type="file"
            accept="image/*"
            onChange={handleUpload}
            className="hidden"
            id={inputId}
            disabled={uploading}
          />
          <label htmlFor={inputId} className="cursor-pointer flex flex-col items-center">
            <Upload size={20} className="text-stone-400 mb-2" />
            <p className="text-[10px] font-montserrat text-stone-600 mb-0.5">
              {uploading ? 'Uploading...' : 'Click to upload image'}
            </p>
            <p className="text-[9px] font-montserrat text-stone-400">JPG, PNG, WEBP, GIF · max 5MB</p>
          </label>
        </div>
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full border border-stone-200 px-4 py-3 text-xs font-montserrat outline-none focus:border-stone-900"
          placeholder={placeholder}
        />
      )}

      {/* Error */}
      {error && <p className="text-[9px] font-montserrat text-red-500 mt-1">{error}</p>}

      {/* Hint */}
      {hint && <p className="text-[9px] font-montserrat text-stone-400 mt-1">{hint}</p>}

      {/* Preview */}
      {value && (
        <div className="mt-2 relative group">
          <img
            src={value}
            alt="Preview"
            className="w-full h-32 object-cover rounded border border-stone-200"
          />
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute top-1 right-1 bg-red-500 hover:bg-red-600 text-white text-[9px] font-montserrat px-2 py-1 rounded transition-colors"
            title="Remove image"
          >
            ✕ Remove
          </button>
        </div>
      )}
    </div>
  );
};

export default ImageUploadField;
