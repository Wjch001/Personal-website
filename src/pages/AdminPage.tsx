import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getContactSubmissions, markAsRead, deleteSubmission, getUnreadCount } from '../utils/dataStorage';

const AdminPage = () => {
  const [submissions, setSubmissions] = useState(getContactSubmissions());
  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');

  useEffect(() => {
    // 从localStorage重新加载数据
    setSubmissions(getContactSubmissions());
  }, []);

  const filteredSubmissions = submissions.filter(submission => {
    if (filter === 'unread') return !submission.read;
    if (filter === 'read') return submission.read;
    return true;
  });

  const handleMarkAsRead = (id: string) => {
    markAsRead(id);
    setSubmissions(getContactSubmissions());
  };

  const handleDelete = (id: string) => {
    if (confirm('确定要删除这条消息吗？')) {
      deleteSubmission(id);
      setSubmissions(getContactSubmissions());
    }
  };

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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">消息管理</h1>
          <p className="text-xl text-gray-600">
            查看和管理访客的联系留言
            {getUnreadCount() > 0 && (
              <span className="ml-2 px-3 py-1 bg-red-500 text-white rounded-full text-sm">
                {getUnreadCount()} 条未读
              </span>
            )}
          </p>
        </motion.div>

        {/* 筛选按钮 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          viewport={{ once: true }}
          className="flex justify-center gap-4 mb-8"
        >
          <button
            onClick={() => setFilter('all')}
            className={`px-6 py-2 rounded-lg transition-colors ${
              filter === 'all'
                ? 'bg-primary-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            全部 ({submissions.length})
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`px-6 py-2 rounded-lg transition-colors ${
              filter === 'unread'
                ? 'bg-red-500 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            未读 ({submissions.filter(s => !s.read).length})
          </button>
          <button
            onClick={() => setFilter('read')}
            className={`px-6 py-2 rounded-lg transition-colors ${
              filter === 'read'
                ? 'bg-green-500 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            已读 ({submissions.filter(s => s.read).length})
          </button>
        </motion.div>

        {/* 消息列表 */}
        <div className="grid gap-6">
          {filteredSubmissions.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <p className="text-gray-500 text-lg">暂无消息</p>
            </motion.div>
          ) : (
            filteredSubmissions.map((submission) => (
              <motion.div
                key={submission.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className={`bg-white rounded-xl shadow-md p-6 border-l-4 ${
                  submission.read ? 'border-green-500' : 'border-red-500'
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    {!submission.read && (
                      <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-sm font-medium">
                        未读
                      </span>
                    )}
                    <span className="text-sm text-gray-500">
                      {formatTime(submission.timestamp)}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    {!submission.read && (
                      <button
                        onClick={() => handleMarkAsRead(submission.id)}
                        className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm"
                      >
                        标记已读
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(submission.id)}
                      className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-sm"
                    >
                      删除
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-1">姓名</h3>
                    <p className="text-gray-900 font-semibold">{submission.name}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-1">邮箱</h3>
                    <p className="text-gray-900">{submission.email}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-1">主题</h3>
                    <p className="text-gray-900">{submission.subject}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-1">消息内容</h3>
                    <p className="text-gray-700 leading-relaxed">{submission.message}</p>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPage;