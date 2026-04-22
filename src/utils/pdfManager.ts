// PDF管理工具
export interface PDFInfo {
  id: string;
  name: string;
  url: string;
  uploadTime: number;
  size: number;
  type: 'resume' | 'portfolio' | 'other';
}

// 获取所有PDF文件
export const getPDFs = (): PDFInfo[] => {
  const stored = localStorage.getItem('pdf-files');
  return stored ? JSON.parse(stored) : [];
};

// 保存PDF文件信息
export const savePDF = (file: File, type: 'resume' | 'portfolio' | 'other' = 'resume'): PDFInfo | null => {
  try {
    // 创建文件对象
    const pdfFile: PDFInfo = {
      id: Date.now().toString(),
      name: file.name,
      url: URL.createObjectURL(file),
      uploadTime: Date.now(),
      size: file.size,
      type,
    };

    const pdfs = getPDFs();
    pdfs.push(pdfFile);
    localStorage.setItem('pdf-files', JSON.stringify(pdfs));

    return pdfFile;
  } catch (error) {
    console.error('Error saving PDF:', error);
    return null;
  }
};

// 删除PDF文件
export const deletePDF = (id: string): boolean => {
  const pdfs = getPDFs();
  const pdfIndex = pdfs.findIndex(p => p.id === id);

  if (pdfIndex !== -1) {
    // 释放URL对象
    URL.revokeObjectURL(pdfs[pdfIndex].url);
    pdfs.splice(pdfIndex, 1);
    localStorage.setItem('pdf-files', JSON.stringify(pdfs));
    return true;
  }
  return false;
};

// 获取特定类型的PDF
export const getPDFsByType = (type: 'resume' | 'portfolio' | 'other'): PDFInfo[] => {
  return getPDFs().filter(pdf => pdf.type === type);
};

// 获取简历PDF
export const getResumePDF = (): PDFInfo | null => {
  const resumePDFs = getPDFsByType('resume');
  return resumePDFs.length > 0 ? resumePDFs[0] : null;
};

// 格式化文件大小
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};