import { Download } from 'lucide-react';

interface DownloadButtonProps {
  file: string;
  label?: string;
  description?: string;
}

export default function DownloadButton({ 
  file, 
  label = 'Download Resource',
  description 
}: DownloadButtonProps) {
  return (
    <div className="my-8 bg-gray-50 border border-gray-200 rounded-lg p-6">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-brand-red rounded-lg flex items-center justify-center flex-shrink-0">
          <Download className="text-white" size={24} />
        </div>
        <div className="flex-1">
          {description && (
            <p className="text-gray-700 mb-3">{description}</p>
          )}
          <a
            href={file}
            download
            className="inline-flex items-center gap-2 bg-brand-red text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
          >
            <Download size={18} />
            {label}
          </a>
        </div>
      </div>
    </div>
  );
}
