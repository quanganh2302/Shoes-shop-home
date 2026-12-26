import axios from "axios";

// Cùng một app nên chỉ cần thêm basePath (vd. /demo/shoes) trước /api/...
const http = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
});

export default http;
