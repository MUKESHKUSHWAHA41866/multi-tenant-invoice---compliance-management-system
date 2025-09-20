// import axios from 'axios';

// const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api';

// const instance = axios.create({
//   baseURL: API_BASE
// });

// export function setAuthToken(token) {
//   if (token) instance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
//   else delete instance.defaults.headers.common['Authorization'];
// }

// export default instance;






// frontend/src/api/api.js
import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api';

const instance = axios.create({
  baseURL: API_BASE,
  withCredentials: false
});

export function setAuthToken(token) {
  if (token) instance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  else delete instance.defaults.headers.common['Authorization'];
}

export async function logoutApi() {
  try {
    await instance.post('/auth/logout');
  } catch (e) {
    // ignore; still log out client-side
  }
}

export default instance;

