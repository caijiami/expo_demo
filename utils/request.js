import axios from 'axios';
import { Platform } from 'react-native';

// 创建axios实例
const request = axios.create({
  baseURL: '', // 基础URL
  timeout: 10000, // 请求超时时间
  headers: {
    'Content-Type': 'application/json',
    'X-Platform': Platform.OS,
  },
});

// 请求拦截器
request.interceptors.request.use(
  (config) => {
    // 添加token等认证信息
    const token = localStorage.getItem ? localStorage.getItem('token') : null;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    // 添加请求时间戳
    config.headers['X-Request-Time'] = new Date().getTime();
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
request.interceptors.response.use(
  (response) => {
    // 只返回data部分
    return response.data;
  },
  (error) => {
    // 统一处理错误
    if (error.response) {
      // 服务器返回错误状态码
      switch (error.response.status) {
        case 401:
          // 未授权，处理登录
          console.error('未授权，请重新登录');
          // 可以在这里跳转到登录页面
          break;
        case 403:
          console.error('禁止访问');
          break;
        case 404:
          console.error('资源不存在');
          break;
        case 408:
          console.error('请求超时');
          break;
        case 500:
          console.error('服务器错误');
          break;
        case 502:
          console.error('网关错误');
          break;
        case 503:
          console.error('服务不可用');
          break;
        case 504:
          console.error('网关超时');
          break;
        default:
          console.error(`请求失败，状态码: ${error.response.status}`);
          break;
      }
    } else if (error.request) {
      // 请求已发出但没有收到响应
      console.error('网络错误，请检查网络连接');
    } else {
      // 请求配置出错
      console.error('请求配置错误:', error.message);
    }
    return Promise.reject(error);
  }
);

// 封装请求方法
export const api = {
  get: (url, params) => request.get(url, { params }),
  post: (url, data) => request.post(url, data),
  put: (url, data) => request.put(url, data),
  delete: (url) => request.delete(url),
  upload: (url, formData) => request.post(url, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
    onUploadProgress: (progressEvent) => {
      const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
      console.log(`上传进度: ${percentCompleted}%`);
    },
  }),
  download: (url, params) => request.get(url, {
    params,
    responseType: 'blob',
    onDownloadProgress: (progressEvent) => {
      const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
      console.log(`下载进度: ${percentCompleted}%`);
    },
  }),
};

// 取消请求
const CancelToken = axios.CancelToken;
const source = CancelToken.source();

export const cancelRequest = () => {
  source.cancel('请求已取消');
};

export default request;