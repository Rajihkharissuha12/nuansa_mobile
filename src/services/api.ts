// import NetInfo from "@react-native-community/netinfo";

// export async function apiFetch(
//   url: string,
//   options?: RequestInit
// ) {
//   const state = await NetInfo.fetch();

//   const connected =
//     state.isConnected &&
//     state.isInternetReachable !== false;

//   if (!connected) {
//     throw new Error("Tidak ada koneksi internet");
//   }

//   const response = await fetch(url, options);

//   if (!response.ok) {
//     throw new Error(`HTTP Error ${response.status}`);
//   }

//   return response;
// }
