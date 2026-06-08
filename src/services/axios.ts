// import axios from "axios";
// import NetInfo from "@react-native-community/netinfo";

// export const api = axios.create({
//   baseURL: "https://api-domain-kamu.com",
// });

// api.interceptors.request.use(async (config) => {
//   const state = await NetInfo.fetch();

//   const connected = state.isConnected && state.isInternetReachable !== false;

//   if (!connected) {
//     return Promise.reject(new Error("Tidak ada koneksi internet"));
//   }

//   return config;
// });

// import { apiFetch } from "@/services/api";

// const response = await apiFetch(
//   `${BASE_URL}/orders`
// );

// const data = await response.json();
