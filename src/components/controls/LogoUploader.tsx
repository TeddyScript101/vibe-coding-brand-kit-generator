'use client';

import React, { useRef, useState } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { useBrand } from '@/hooks/useBrand';
//@ts-ignore
import clsx from 'clsx';

export const LogoUploader = () => {
    const { brand, setLogo, extractColorsFromLogo } = useBrand();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const imgRef = useRef<HTMLImageElement>(null);

    const handleFile = (file: File) => {
        if (file && (file.type === 'image/png' || file.type === 'image/jpeg' || file.type === 'image/svg+xml')) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const result = e.target?.result as string;
                setLogo(result);
            };
            reader.readAsDataURL(file);
        } else {
            alert('Please upload a valid PNG, JPG, or SVG file.');
        }
    };

    // Trigger color extraction when image loads
    const onImageLoad = () => {
        if (imgRef.current) {
            extractColorsFromLogo(imgRef.current);
        }
    }

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0]);
        }
    };

    const removeLogo = () => {
        setLogo('');
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    return (
        <div className="w-full mb-6">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Logo</h3>

            {!brand.logo ? (
                <div className="flex flex-col gap-3">
                    <div
                        onClick={() => fileInputRef.current?.click()}
                        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                        onDragLeave={() => setIsDragging(false)}
                        onDrop={handleDrop}
                        className={clsx(
                            "border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer transition-all duration-200",
                            isDragging ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                        )}
                    >
                        <div className="bg-white p-3 rounded-full shadow-sm mb-3">
                            <Upload className="w-6 h-6 text-gray-400" />
                        </div>
                        <p className="text-sm font-medium text-gray-700">Click to upload or drag & drop</p>
                        <p className="text-xs text-gray-400 mt-1">PNG, JPG or SVG (max 2MB)</p>
                        <input
                            ref={fileInputRef}
                            type="file"
                            className="hidden"
                            accept="image/png, image/jpeg, image/svg+xml"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-gray-200" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-white px-2 text-gray-400">Or via URL</span>
                        </div>
                    </div>

                    <div className="flex gap-2">
                        <input
                            type="text"
                            placeholder="Paste image URL..."
                            className="flex-1 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:bg-white transition-all"
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    const val = e.currentTarget.value;
                                    if (val) setLogo(val);
                                }
                            }}
                            onBlur={(e) => {
                                const val = e.target.value;
                                if (val) setLogo(val);
                            }}
                        />
                        <button
                            className="bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-lg px-3 py-2 text-sm font-medium transition-colors"
                            onClick={(e) => {
                                // Find previous sibling input
                                const input = e.currentTarget.previousElementSibling as HTMLInputElement;
                                if (input && input.value) setLogo(input.value);
                            }}
                        >
                            <ImageIcon className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            ) : (
                <div className="relative group rounded-xl border border-gray-200 bg-gray-50 p-4 flex items-center justify-center overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        ref={imgRef}
                        src={brand.logo}
                        alt="Uploaded Logo"
                        className="max-h-24 object-contain"
                        onLoad={onImageLoad}
                        onError={() => {
                            alert('Failed to load image. Please check the URL.');
                            setLogo('');
                        }}
                        crossOrigin="anonymous"
                    />
                    <button
                        onClick={removeLogo}
                        className="absolute top-2 right-2 p-1.5 bg-white rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50 hover:text-red-500"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>
            )}
        </div>
    );
};
