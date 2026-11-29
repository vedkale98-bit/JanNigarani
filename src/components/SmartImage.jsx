import { useState } from 'react';
import { HardHat } from 'lucide-react';

export function SmartImage({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-navy-900 via-navy-800 to-slate-800 text-slate-200 p-4 text-center ${className}`}
      >
        <HardHat className="h-8 w-8 text-emerald-400 mb-2" />
        <span className="text-xs font-medium text-slate-300 line-clamp-2">
          {alt || 'Road Construction Site (DEMO DATA)'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
