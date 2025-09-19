'use client';

import React, { useState } from 'react';
import FileList, { FileItem } from '@/components/FileList';

const Home: React.FC = () => {
  const [files, setFiles] = useState<FileItem[]>([
    { id: '1', name: '7E22-12 constraint.xlsx', type: 'excel' },
    { id: '2', name: '7E55-11 constraint.xlsx', type: 'excel' }
  ]);

  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFiles = (fileList: FileList) => {
    const newFiles = Array.from(fileList).map((file, index) => ({
      id: `${Date.now()}_${index}`,
      name: file.name,
      type: 'excel' as const
    }));
    
    setFiles(prev => [...prev, ...newFiles]);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFiles(e.target.files);
    }
  };

  const handleFileClick = (file: FileItem) => {
    console.log('Selected file:', file);
    // 這裡可以處理檔案點擊事件
  };

  return (
    <div className=" bg-gray-50">
      

      <div className="flex">
        {/* Left Sidebar - File List */}
        <FileList 
          files={files} 
          onFileClick={handleFileClick}
        />

        {/* Main Content - Upload Area */}
        <div className="flex-1 p-8">
          <div className="max-w-2xl mx-auto">
            {/* Upload Zone */}
            <div
              className={`
                relative border-2 border-dashed rounded-lg p-12 text-center transition-colors
                ${dragActive 
                  ? 'border-blue-400 bg-blue-50' 
                  : 'border-gray-300 bg-white hover:border-gray-400 hover:bg-gray-50'
                }
              `}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <input
                type="file"
                id="file-input"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                onChange={handleFileInput}
                multiple
                accept=".xlsx,.xls"
              />
              
              {/* Upload Icon */}
              <div className="mx-auto w-16 h-16 mb-4">
                <div className="w-full h-full bg-gray-100 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
              </div>

              <div className="text-gray-600 mb-2">
                <span className="font-medium">(Upload EXCEL)</span>
              </div>
              
              <div className="text-sm text-gray-500 mb-6">
                拖拉檔案到此處或點擊參照檔案
              </div>

              {/* Upload Button */}
              <button 
                className="inline-flex items-center px-6 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                onClick={() => document.getElementById('file-input')?.click()}
              >
                選擇檔案
              </button>
            </div>

            {/* File Type Info */}
            <div className="mt-6 text-xs text-gray-500 text-center">
              支援檔案格式：XLSX, XLS
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;