'use client';

import { Camera, FileImage, UploadCloud } from 'lucide-react';
import Image from 'next/image';
import { useRef, useState } from 'react';

interface ImageInputProps {
  onImageChange: (file: File | null) => void;
}

export function ImageInput({ onImageChange }: ImageInputProps) {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (files: FileList | null) => {
    if (files && files[0]) {
      const file = files[0];
      onImageChange(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      onImageChange(null);
      setImagePreview(null);
    }
  };

  const handleRemoveImage = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    handleFileChange(null);
  };

  // Placeholder for camera functionality
  const handleCameraCapture = () => {
    alert('Camera functionality will be implemented soon!');
  };

  return (
    <div className="space-y-4">
      <div 
        className="w-full h-48 border-2 border-dashed border-gray-300 rounded-xl flex flex-col justify-center items-center text-center cursor-pointer hover:border-indigo-500 hover:bg-indigo-50 transition-colors duration-200"
        onClick={() => fileInputRef.current?.click()}
      >
        <UploadCloud className="w-10 h-10 text-gray-400 mb-2" />
        <p className="text-gray-600">คลิกเพื่ออัปโหลด หรือลากไฟล์มาวาง</p>
        <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFileChange(e.target.files)}
        />
      </div>

      {imagePreview && (
        <div className="relative w-full max-w-xs mx-auto animate-in fade-in zoom-in-95 duration-300">
          <p className="text-center text-sm text-gray-600 mb-2">รูปภาพตัวอย่าง:</p>
          <div className="relative group">
            <Image src={imagePreview} alt="Preview" width={300} height={300} className="rounded-lg shadow-md w-full h-auto" />
            <button 
              onClick={handleRemoveImage}
              className="absolute top-2 right-2 bg-black bg-opacity-50 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            >
              &#x2715;
            </button>
          </div>
        </div>
      )}

      <div className="flex items-center justify-center space-x-4">
          <div className="h-px bg-gray-300 flex-grow"></div>
          <span className="text-gray-500">หรือ</span>
          <div className="h-px bg-gray-300 flex-grow"></div>
      </div>

      <button
        type="button"
        onClick={handleCameraCapture}
        className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-100 transition-colors duration-200"
      >
        <Camera className="w-5 h-5" />
        <span>ถ่ายภาพ</span>
      </button>
    </div>
  );
}
