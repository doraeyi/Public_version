'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import FileList, { FileItem } from '@/components/FileList';

interface ExportData {
  id: number;
  netName: string;
  totalLength: string;
  定線主要層面: string;
  阻抗規格: string;
  誤差: string;
}

const ExportPage: React.FC = () => {
  const router = useRouter();
  
  const [files] = useState<FileItem[]>([
    { id: '1', name: '7E22-12 constraint.xlsx', type: 'excel' },
    { id: '2', name: '7E55-11 constraint.xlsx', type: 'excel' }
  ]);

  const [exportData] = useState<ExportData[]>([
    {
      id: 1,
      netName: 'M_B_DDR1_DQS_0_DP + M_B_DDR1_DQS_0_DN',
      totalLength: '3243.3833 + 3243.1284',
      定線主要層面: 'INT3',
      阻抗規格: '70',
      誤差: '10 %'
    },
    {
      id: 2,
      netName: 'M_B_DDR1_DQ0_0',
      totalLength: '3309.9511',
      定線主要層面: 'INT3',
      阻抗規格: '40',
      誤差: '10 %'
    },
    {
      id: 3,
      netName: '"M_A_DDR0_DQS_0_DP + M_A_DDR0_DQS_0_DN"',
      totalLength: '4052.2109 + 4051.6720',
      定線主要層面: 'INT6',
      阻抗規格: '70',
      誤差: '10 %'
    },
    {
      id: 4,
      netName: 'M_A_DDR0_DQ0_0',
      totalLength: '4177.8226',
      定線主要層面: 'INT6',
      阻抗規格: '40',
      誤差: '10 %'
    }
  ]);

  const handleFileClick = (file: FileItem) => {
    console.log('Selected file:', file);
    // 這裡可以加載對應檔案的數據
  };

  return (
    <div className=" bg-gray-50">
     

      <div className="flex">
        {/* Left Sidebar - File List */}
        <FileList 
          files={files} 
          onFileClick={handleFileClick}
        />

        {/* Main Content - Export Data */}
        <div className="flex-1 p-6">
          <div className="bg-white rounded-lg shadow-sm">
            {/* Export Header */}
            <div className="px-6 py-4  border-gray-200 flex items-center justify-between">
              <h2 className="text-lg font-medium text-gray-900">檢視匯出</h2>
              <div className="flex items-center space-x-3">
                <button className="inline-flex items-center px-4 py-2 bg-black text-white text-sm font-medium rounded-md hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  匯出板內阻抗量測格式
                </button>
                <button 
                  onClick={() => router.push('/')}
                  className="inline-flex items-center bg-white text-sm text-gray-500 hover:text-gray-700 transition-colors cursor-pointer border border-gray-300 rounded-md px-4 py-2"
                >
                  返回上傳
                </button>
              </div>
            </div>

            {/* Export Table */}
            <div className="overflow-x-auto p-6">
                <table className="w-full bg-gray-100 border border-gray-300">
                    <thead>
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider border-b border-gray-300 border-r last:border-r-0">
                                測試點位編號
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider border-b border-gray-300 border-r last:border-r-0">
                                Net name
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider border-b border-gray-300 border-r last:border-r-0">
                                Total Length
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider border-b border-gray-300 border-r last:border-r-0">
                                定線主要層面
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider border-b border-gray-300 border-r last:border-r-0">
                                阻抗規格(ohm)
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider border-b border-gray-300">
                                誤差 +/-
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {exportData.map((row, idx) => (
                            <tr
                                key={row.id}
                                className={idx % 2 === 0 ? "bg-white" : "bg-gray-100"}
                            >
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium border-r border-gray-300 last:border-r-0">
                                    {row.id}
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-900 max-w-md border-r border-gray-300 last:border-r-0">
                                    {row.netName}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 border-r border-gray-300 last:border-r-0">
                                    {row.totalLength}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-center border-r border-gray-300 last:border-r-0">
                                    {row.定線主要層面}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-center border-r border-gray-300 last:border-r-0">
                                    {row.阻抗規格}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-center">
                                    {row.誤差}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportPage;