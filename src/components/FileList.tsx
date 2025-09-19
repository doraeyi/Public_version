'use client';

import React from 'react';

export interface FileItem {
  id: string;
  name: string;
  type: 'excel';
}

interface FileListProps {
  files: FileItem[];
  onFileClick?: (file: FileItem) => void;
  className?: string;
}

const FileList: React.FC<FileListProps> = ({ 
  files, 
  onFileClick, 
  className = "w-80" 
}) => {
  return (
    <div className={`${className} bg-white border-r border-gray-200 min-h-[calc(100vh-73px)]`}>
      <div className="p-4">
        <h2 className="text-sm font-medium text-gray-700 mb-4">匯出紀錄</h2>
        
        <div className="space-y-2">
          {files.map((file) => (
            <div
              key={file.id}
              className="flex items-center p-3 rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer"
              onClick={() => onFileClick?.(file)}
            >
              {/* Excel Icon */}
              <div className="w-8 h-8 mr-3 flex items-center justify-center">
                <div className="w-6 h-6 bg-green-500 rounded-sm flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
                  </svg>
                </div>
              </div>
              
              <div className="flex-1">
                <div className="text-sm text-gray-900 font-medium">
                  {file.name}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FileList;