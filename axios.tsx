import axios, { AxiosInstance, AxiosResponse } from "axios";

const https: AxiosInstance = axios.create({
  // API nằm cùng app; NEXT_PUBLIC_BASE_PATH vd. /demo/shoes khi chạy dưới kat-solutions.net
  baseURL: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
});

https.interceptors.response.use((response: AxiosResponse) => {
  return response.data;
});

export default https;
