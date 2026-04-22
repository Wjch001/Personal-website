import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { savePDF, getPDFs, deletePDF, formatFileSize } from '../utils/pdfManager';

const PDFManagerPage = () => {
  const [pdfs, setPDFs] = useState(getPDFs());
  const [selectedType, setSelectedType] = useState<'all' | 'resume' | 'portfolio' | 'other'>('all');
  const [uploadStatus, setUploadStatus] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // 验证文件类型
    if (file.type !== 'application/pdf') {
      setUploadStatus('请选择PDF文件');
      return;
    }

    // 验证文件大小（最大10MB）
    if (file.size > 10 * 1024 * 1024) {
      setUploadStatus('文件大小不能超过10MB');
      return;
    }

    setUploadStatus('正在上传...');

    // 确定文件类型
    let type: 'resume' | 'portfolio' | 'other' = 'other';
    if (file.name.toLowerCase().includes('resume') ||
        file.name.toLowerCase().includes('简历')) {
      type = 'resume';
    } else if (file.name.toLowerCase().includes('portfolio') ||
               file.name.toLowerCase().includes('作品集')) {
      type = 'portfolio';
    }

    // 保存PDF
    const savedPDF = savePDF(file, type);

    if (savedPDF) {
      setUploadStatus('上传成功！');
      setPDFs(getPDFs());
      // 清空文件输入
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      // 3秒后清除状态
      setTimeout(() => setUploadStatus(''), 3000);
    } else {
      setUploadStatus('上传失败，请重试');
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('确定要删除这个PDF文件吗？')) {
      if (deletePDF(id)) {
        setPDFs(getPDFs());
      }
    }
  };

  const filteredPDFs = selectedType === 'all'
    ? pdfs
    : pdfs.filter(pdf => pdf.type === selectedType);

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">PDF文件管理</h1>
          <p className="text-xl text-gray-600">
            上传和管理你的简历PDF文件
          </p>
        </motion.div>

        {/* 上传区域 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          viewport={{ once: true }}
          className="bg-white rounded-xl shadow-md p-8 mb-8"
        >
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">上传新PDF</h2>

          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary-500 transition-colors">
            <input
              type="file"
              accept=".pdf"
              onChange={handleFileUpload}
              ref={fileInputRef}
              className="hidden"
              id="pdf-upload"
            />
            <label htmlFor="pdf-upload" className="cursor-pointer">
              <div className="space-y-4">
                <div className="text-4xl text-gray-400">📄</div>
                <div>
                  <p className="text-lg font-medium text-gray-700">
                    点击或拖拽PDF文件到此处
                  </p>
                  <p className="text-sm text-gray-500 mt-2">
                    支持PDF格式，最大10MB
                  </p>
                </div>
              </div>
            </label>
          </div>

          {uploadStatus && (
            <div className={`mt-4 p-3 rounded-lg text-center ${
              uploadStatus.includes('成功')
                ? 'bg-green-100 text-green-700'
                : uploadStatus.includes('失败')
                ? 'bg-red-100 text-red-700'
                : 'bg-yellow-100 text-yellow-700'
            }`}>
              {uploadStatus}
            </div>
          )}
        </motion.div>

        {/* 文件列表 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold text-gray-900">PDF文件列表</h2>
            <div className="flex gap-2">
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value as any)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">全部类型</option>
                <option value="resume">简历</option>
                <option value="portfolio">作品集</option>
                <option value="other">其他</option>
              </select>
            </div>
          </div>

          {filteredPDFs.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12 bg-white rounded-xl shadow-md"
            >
              <p className="text-gray-500 text-lg">暂无PDF文件</p>
              <p className="text-gray-400 mt-2">请先上传PDF文件</p>
            </motion.div>
          ) : (
            <div className="grid gap-4">
              {filteredPDFs.map((pdf) => (
                <motion.div
                  key={pdf.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-lg shadow-md p-6 flex items-center justify-between hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-4xl text-red-500">📄</div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{pdf.name}</h3>
                      <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                        <span>大小: {formatFileSize(pdf.size)}</span>
                        <span>上传时间: {formatTime(pdf.uploadTime)}</span>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          pdf.type === 'resume' ? 'bg-blue-100 text-blue-700' :
                          pdf.type === 'portfolio' ? 'bg-green-100 text-green-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {pdf.type === 'resume' ? '简历' :
                           pdf.type === 'portfolio' ? '作品集' : '其他'}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={pdf.url}
                      download={pdf.name}
                      className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm"
                    >
                      下载
                    </a>
                    <button
                      onClick={() => handleDelete(pdf.id)}
                      className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-sm"
                    >
                      删除
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default PDFManagerPage;