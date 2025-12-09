import React, { useState, useRef } from 'react';
import { Upload, X, Image as ImageIcon, Video, Loader } from 'lucide-react';
import { storage } from '../../firebase';
import { ref, uploadBytesResumable, getDownloadURL, deleteObject } from 'firebase/storage';
import { UploadFile } from '../../types';

interface FileUploaderProps {
  categorySlug: string;
  productId: string;
  onFilesUploaded: (urls: string[], type: 'image' | 'video') => void;
  type: 'image' | 'video';
  existingUrls?: string[];
  maxFiles?: number;
}

const FileUploader: React.FC<FileUploaderProps> = ({
  categorySlug,
  productId,
  onFilesUploaded,
  type,
  existingUrls = [],
  maxFiles = 10,
}) => {
  const [files, setFiles] = useState<UploadFile[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadedUrls, setUploadedUrls] = useState<string[]>(existingUrls);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const acceptedTypes = type === 'image' 
    ? 'image/jpeg,image/png,image/jpg,image/webp'
    : 'video/mp4,video/webm,video/ogg';

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    
    if (uploadedUrls.length + files.length + selectedFiles.length > maxFiles) {
      alert(`Maximum ${maxFiles} ${type}s allowed`);
      return;
    }

    const newFiles: UploadFile[] = selectedFiles.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      type,
      uploadProgress: 0,
    }));

    setFiles(prev => [...prev, ...newFiles]);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const droppedFiles = Array.from(e.dataTransfer.files);
    
    const validFiles = droppedFiles.filter(file => {
      if (type === 'image') {
        return file.type.startsWith('image/');
      } else {
        return file.type.startsWith('video/');
      }
    });

    if (uploadedUrls.length + files.length + validFiles.length > maxFiles) {
      alert(`Maximum ${maxFiles} ${type}s allowed`);
      return;
    }

    const newFiles: UploadFile[] = validFiles.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      type,
      uploadProgress: 0,
    }));

    setFiles(prev => [...prev, ...newFiles]);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const removeFile = (index: number) => {
    setFiles(prev => {
      const newFiles = [...prev];
      URL.revokeObjectURL(newFiles[index].preview);
      newFiles.splice(index, 1);
      return newFiles;
    });
  };

  const removeUploadedFile = async (url: string, index: number) => {
    try {
      // Delete from Storage
      const fileRef = ref(storage, url);
      await deleteObject(fileRef);
      
      // Remove from state
      setUploadedUrls(prev => {
        const newUrls = [...prev];
        newUrls.splice(index, 1);
        return newUrls;
      });
      
      onFilesUploaded(uploadedUrls.filter((_, i) => i !== index), type);
    } catch (error) {
      console.error('Error deleting file:', error);
      alert('Failed to delete file');
    }
  };

  const uploadFiles = async () => {
    if (files.length === 0) return;

    setUploading(true);
    const newUploadedUrls: string[] = [];

    try {
      for (let i = 0; i < files.length; i++) {
        const uploadFile = files[i];
        const timestamp = Date.now();
        const fileName = `${timestamp}_${uploadFile.file.name}`;
        const storagePath = `products/${categorySlug}/${productId}/${fileName}`;
        const storageRef = ref(storage, storagePath);

        const uploadTask = uploadBytesResumable(storageRef, uploadFile.file);

        await new Promise<void>((resolve, reject) => {
          uploadTask.on(
            'state_changed',
            (snapshot) => {
              const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
              setFiles(prev => {
                const updated = [...prev];
                updated[i].uploadProgress = progress;
                return updated;
              });
            },
            (error) => {
              console.error('Upload error:', error);
              reject(error);
            },
            async () => {
              const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
              newUploadedUrls.push(downloadURL);
              resolve();
            }
          );
        });
      }

      // Update state with new URLs
      const allUrls = [...uploadedUrls, ...newUploadedUrls];
      setUploadedUrls(allUrls);
      onFilesUploaded(allUrls, type);

      // Clear files after successful upload
      files.forEach(f => URL.revokeObjectURL(f.preview));
      setFiles([]);
      
      alert(`${newUploadedUrls.length} ${type}(s) uploaded successfully!`);
    } catch (error) {
      console.error('Upload failed:', error);
      alert('Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-semibold text-gray-700">
          {type === 'image' ? '📷 Upload Images' : '🎥 Upload Videos'}
        </label>
        <span className="text-xs text-gray-500">
          {uploadedUrls.length + files.length} / {maxFiles}
        </span>
      </div>

      {/* Drag & Drop Zone */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onClick={() => fileInputRef.current?.click()}
        className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-green-500 transition-colors bg-gray-50 hover:bg-gray-100"
      >
        <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
        <p className="text-sm text-gray-600 mb-2">
          Drag & drop {type}s here or click to browse
        </p>
        <p className="text-xs text-gray-400">
          {type === 'image' ? 'JPG, PNG, WebP (max 5MB each)' : 'MP4, WebM (max 50MB each)'}
        </p>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept={acceptedTypes}
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>

      {/* Preview Selected Files */}
      {files.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-semibold text-gray-700">Selected Files:</p>
            <button
              onClick={uploadFiles}
              disabled={uploading}
              className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {uploading ? (
                <>
                  <Loader className="w-4 h-4 animate-spin" />
                  Uploading...
                </>
              ) : (
                `Upload ${files.length} ${type}(s)`
              )}
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {files.map((file, index) => (
              <div key={index} className="relative group">
                {type === 'image' ? (
                  <img
                    src={file.preview}
                    alt={`Preview ${index + 1}`}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                ) : (
                  <div className="w-full h-32 bg-gray-200 rounded-lg flex items-center justify-center">
                    <Video className="w-8 h-8 text-gray-400" />
                  </div>
                )}
                <button
                  onClick={() => removeFile(index)}
                  className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-4 h-4" />
                </button>
                {file.uploadProgress !== undefined && file.uploadProgress > 0 && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-200 rounded-b-lg overflow-hidden">
                    <div
                      className="h-full bg-green-500 transition-all"
                      style={{ width: `${file.uploadProgress}%` }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Uploaded Files */}
      {uploadedUrls.length > 0 && (
        <div>
          <p className="text-sm font-semibold text-gray-700 mb-2">Uploaded Files:</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {uploadedUrls.map((url, index) => (
              <div key={index} className="relative group">
                {type === 'image' ? (
                  <img
                    src={url}
                    alt={`Uploaded ${index + 1}`}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                ) : (
                  <video
                    src={url}
                    className="w-full h-32 object-cover rounded-lg"
                    controls={false}
                  />
                )}
                <button
                  onClick={() => removeUploadedFile(url, index)}
                  className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute bottom-2 left-2 bg-green-500 text-white px-2 py-1 rounded text-xs">
                  ✓ Uploaded
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FileUploader;
