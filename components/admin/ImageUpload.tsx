'use client';

import { useState } from 'react';
import { Upload, X } from 'lucide-react';
import { uploadImage } from '@/lib/supabase';

interface ImageUploadProps {
    value?: string;
    onChange: (url: string) => void;
    disabled?: boolean;
}

export default function ImageUpload({ value, onChange, disabled }: ImageUploadProps) {
    const [isUploading, setIsUploading] = useState(false);

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        try {
            const file = e.target.files?.[0];
            if (!file) return;

            setIsUploading(true);
            const url = await uploadImage(file);
            if (url) {
                onChange(url);
            }
        } catch (error) {
            console.error('Error uploading image:', error);
            alert('Failed to upload image');
        } finally {
            setIsUploading(false);
        }
    };

    if (value) {
        return (
            <div className="relative w-full h-48 rounded-lg overflow-hidden border border-gray-800 group">
                <img
                    src={value}
                    alt="Upload"
                    className="w-full h-full object-cover"
                />
                <button
                    onClick={() => onChange('')}
                    className="absolute top-2 right-2 p-1 bg-red-500 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
                    type="button"
                >
                    <X size={16} />
                </button>
            </div>
        );
    }

    return (
        <div className="w-full h-48 rounded-lg border-2 border-dashed border-gray-800 hover:border-purple-500 transition-colors flex flex-col items-center justify-center text-gray-500 hover:text-purple-500 cursor-pointer relative bg-gray-900/50">
            <input
                type="file"
                accept="image/*"
                onChange={handleUpload}
                disabled={disabled || isUploading}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
            />
            {isUploading ? (
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-current"></div>
            ) : (
                <>
                    <Upload size={32} className="mb-2" />
                    <span className="text-sm">Click to upload image</span>
                </>
            )}
        </div>
    );
}
