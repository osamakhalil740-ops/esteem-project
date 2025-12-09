import React, { useState, useRef } from 'react';
import { Upload, X, Image as ImageIcon, Video, Loader } from 'lucide-react';

interface FileUploaderProps {
  type: 'image' | 'video';
  onUploadComplete: (urls: string[]) => void;
  existingUrls?: string[];
  maxFiles?: number;
}

interface UploadingFile {
  file: File;
  progress: number;
  url?: string;
  error?: string;
}

const FileUploaderCloudinary: React.FC<FileUploaderProps> = ({
  type,
  onUploadComplete,
  existingUrls = [],
  maxFiles = 5
}) => {
  const [uploadingFiles, setUploadingFiles] = useState<UploadingFile[]>([]);
  const [urls, setUrls] = useState<string[]>(existingUrls);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
  const CLOUDINARY_UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    
    if (files.length + urls.length > maxFiles) {
      alert(`Maximum ${maxFiles} files allowed`);
      return;
    }

    const validFiles = files.filter(file => {
      if (type === 'image') {
        return file.type.startsWith('image/');
      } else {
        return file.type.startsWith('video/');
      }
    });

    if (validFiles.length !== files.length) {
      alert(`Please select valid ${type} files only`);
    }

    if (validFiles.length > 0) {
      uploadFiles(validFiles);
    }

    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const uploadToCloudinary = async (file: File, onProgress: (progress: number) => void): Promise<string> => {
    return new Promise((resolve, reject) => {
      if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_UPLOAD_PRESET) {
        reject(new Error('Cloudinary configuration is missing. Please add VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET to your .env.local file.'));
        return;
      }

      const formData = new FormData();
      formData.append('file', file);
      formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
      
      // Add resource type based on file type
      if (type === 'video') {
        formData.append('resource_type', 'video');
      }

      const xhr = new XMLHttpRequest();
      
      // Track upload progress
      xhr.upload.addEventListener('progress', (e) => {
        if (e.lengthComputable) {
          const percentComplete = (e.loaded / e.total) * 100;
          onProgress(percentComplete);
        }
      });

      xhr.addEventListener('load', () => {
        if (xhr.status === 200) {
          const response = JSON.parse(xhr.responseText);
          resolve(response.secure_url);
        } else {
          reject(new Error(`Upload failed: ${xhr.statusText}`));
        }
      });

      xhr.addEventListener('error', () => {
        reject(new Error('Upload failed: Network error'));
      });

      xhr.addEventListener('abort', () => {
        reject(new Error('Upload cancelled'));
      });

      const uploadUrl = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/${type}/upload`;
      xhr.open('POST', uploadUrl);
      xhr.send(formData);
    });
  };

  const uploadFiles = async (files: File[]) => {
    const newUploadingFiles: UploadingFile[] = files.map(file => ({
      file,
      progress: 0
    }));

    setUploadingFiles(prev => [...prev, ...newUploadingFiles]);

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const uploadIndex = uploadingFiles.length + i;

      try {
        const url = await uploadToCloudinary(file, (progress) => {
          setUploadingFiles(prev => {
            const updated = [...prev];
            if (updated[uploadIndex]) {
              updated[uploadIndex].progress = progress;
            }
            return updated;
          });
        });

        setUploadingFiles(prev => {
          const updated = [...prev];
          if (updated[uploadIndex]) {
            updated[uploadIndex].url = url;
            updated[uploadIndex].progress = 100;
          }
          return updated;
        });

        setUrls(prev => {
          const newUrls = [...prev, url];
          onUploadComplete(newUrls);
          return newUrls;
        });

      } catch (error) {
        console.error('Upload error:', error);
        setUploadingFiles(prev => {
          const updated = [...prev];
          if (updated[uploadIndex]) {
            updated[uploadIndex].error = error instanceof Error ? error.message : 'Upload failed';
          }
          return updated;
        });
      }
    }

    // Clear completed uploads after a delay
    setTimeout(() => {
      setUploadingFiles(prev => prev.filter(f => !f.url && !f.error));
    }, 2000);
  };

  const handleRemove = (urlToRemove: string) => {
    const newUrls = urls.filter(url => url !== urlToRemove);
    setUrls(newUrls);
    onUploadComplete(newUrls);
  };

  const handleRetry = (index: number) => {
    const fileToRetry = uploadingFiles[index];
    if (fileToRetry && fileToRetry.file) {
      setUploadingFiles(prev => prev.filter((_, i) => i !== index));
      uploadFiles([fileToRetry.file]);
    }
  };

  return (
    <div className="space-y-4">
      {/* Upload Button */}
      <div>
        <input
          ref={fileInputRef}
          type="file"
          accept={type === 'image' ? 'image/*' : 'video/*'}
          multiple
          onChange={handleFileSelect}
          className="hidden"
          id={`file-upload-${type}`}
        />
        <label
          htmlFor={`file-upload-${type}`}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#1DBF73] text-white rounded-lg hover:bg-[#19a863] transition-colors cursor-pointer"
        >
          <Upload className="w-5 h-5" />
          Upload {type === 'image' ? 'Images' : 'Videos'}
        </label>
        <p className="text-sm text-gray-500 mt-2">
          Maximum {maxFiles} {type}s. {urls.length}/{maxFiles} uploaded
        </p>
      </div>

      {/* Uploading Files Progress */}
      {uploadingFiles.length > 0 && (
        <div className="space-y-2">
          {uploadingFiles.map((uploadFile, index) => (
            <div
              key={index}
              className={`p-3 rounded-lg border ${
                uploadFile.error
                  ? 'border-red-300 bg-red-50'
                  : uploadFile.url
                  ? 'border-green-300 bg-green-50'
                  : 'border-gray-300 bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  {type === 'image' ? (
                    <ImageIcon className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  ) : (
                    <Video className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  )}
                  <span className="text-sm text-gray-700 truncate">
                    {uploadFile.file.name}
                  </span>
                </div>
                {uploadFile.error && (
                  <button
                    onClick={() => handleRetry(index)}
                    className="text-sm text-blue-600 hover:text-blue-700 ml-2"
                  >
                    Retry
                  </button>
                )}
                {!uploadFile.url && !uploadFile.error && (
                  <Loader className="w-5 h-5 text-blue-500 animate-spin flex-shrink-0" />
                )}
              </div>
              {uploadFile.error ? (
                <p className="text-sm text-red-600">{uploadFile.error}</p>
              ) : (
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      uploadFile.url ? 'bg-green-500' : 'bg-blue-500'
                    }`}
                    style={{ width: `${uploadFile.progress}%` }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Uploaded Files Grid */}
      {urls.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {urls.map((url, index) => (
            <div
              key={index}
              className="relative group aspect-video bg-gray-100 rounded-lg overflow-hidden border border-gray-200"
            >
              {type === 'image' ? (
                <img
                  src={url}
                  alt={`Upload ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <video
                  src={url}
                  className="w-full h-full object-cover"
                  controls
                />
              )}
              <button
                onClick={() => handleRemove(url)}
                className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Configuration Warning */}
      {(!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_UPLOAD_PRESET) && (
        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800">
            ⚠️ Cloudinary is not configured. Please add the following to your .env.local file:
          </p>
          <pre className="mt-2 text-xs bg-yellow-100 p-2 rounded">
            VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name{'\n'}
            VITE_CLOUDINARY_UPLOAD_PRESET=your_upload_preset
          </pre>
        </div>
      )}
    </div>
  );
};

export default FileUploaderCloudinary;
