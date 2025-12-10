import API from './axios.config';

export const createWeeklyReport = (data) => API.post('/reports', data);
export const getMyReports = (params) => API.get('/reports/me', { params });
export const getMyReportById = (id) => API.get(`/reports/me/${id}`);
export const downloadPDF = (id) => API.get(`/reports/${id}/pdf`, { responseType: 'blob' });
