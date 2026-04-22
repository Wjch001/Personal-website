// 表单数据存储工具
export interface ContactFormData {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: number;
  read: boolean;
}

// 获取所有表单数据
export const getContactSubmissions = (): ContactFormData[] => {
  const stored = localStorage.getItem('contact-form-submissions');
  return stored ? JSON.parse(stored) : [];
};

// 保存新的表单数据
export const saveContactSubmission = (data: Omit<ContactFormData, 'id' | 'timestamp' | 'read'>): ContactFormData => {
  const newSubmission: ContactFormData = {
    id: Date.now().toString(),
    timestamp: Date.now(),
    read: false,
    ...data,
  };

  const submissions = getContactSubmissions();
  submissions.unshift(newSubmission); // 新的放在前面
  localStorage.setItem('contact-form-submissions', JSON.stringify(submissions));

  return newSubmission;
};

// 标记消息为已读
export const markAsRead = (id: string): boolean => {
  const submissions = getContactSubmissions();
  const submission = submissions.find(s => s.id === id);
  if (submission) {
    submission.read = true;
    localStorage.setItem('contact-form-submissions', JSON.stringify(submissions));
    return true;
  }
  return false;
};

// 删除消息
export const deleteSubmission = (id: string): boolean => {
  const submissions = getContactSubmissions();
  const filtered = submissions.filter(s => s.id !== id);
  if (filtered.length !== submissions.length) {
    localStorage.setItem('contact-form-submissions', JSON.stringify(filtered));
    return true;
  }
  return false;
};

// 获取未读消息数量
export const getUnreadCount = (): number => {
  return getContactSubmissions().filter(s => !s.read).length;
};