import axios from "axios";

// 🔗 إعداد الاتصال بالـ backend
const API = axios.create({
  baseURL: "http://localhost:5000/api", // رابط السيرفر
});

// ✅ التأكد من إرسال التوكن (إذا المستخدم مسجّل)
API.interceptors.request.use((req) => {
  const userInfo = localStorage.getItem("userInfo"); // تأكد من اسم المفتاح
  if (userInfo) {
    const { token } = JSON.parse(userInfo);
    if (token) {
      req.headers.Authorization = `Bearer ${token}`;
    }
  }
  return req;
});

// 🧩 دوال الاتصال بـ backend

// تسجيل مستخدم جديد
export const registerUser = (userData) => API.post("/auth/register", userData);

// تسجيل الدخول
export const loginUser = (credentials) => API.post("/auth/login", credentials);

// جلب الصناديق الاستثمارية
export const getFunds = () => API.get("/funds");

// جلب بيانات المحفظة (إن وُجدت)
export const getPortfolio = () => API.get("/portfolio");

// تصدير الـ instance الرئيسي
export default API;
