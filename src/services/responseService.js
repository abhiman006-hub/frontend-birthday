import axios from 'axios';
export const sendResponse = (answers) => axios.post(`${import.meta.env.VITE_API_URL}/responses`, answers, { timeout: 60000 });
