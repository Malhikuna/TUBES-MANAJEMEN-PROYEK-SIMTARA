import { fetchAPI } from "./api";

export interface LoginResponse {
  message: string;
  access_token: string;
  user: {
    sub: string;
    username: string;
    role: "ADMIN" | "DOSEN" | "MAHASISWA";
    nama: string;
  };
}

export const authService = {
  login: async (credentials: any): Promise<LoginResponse> => {
    // Memanggil endpoint NestJS yang baru saja dibuat
    const response = await fetch(process.env.NEXT_PUBLIC_API_URL + "/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Gagal melakukan autentikasi");
    }

    return response.json();
  },

  // Menyimpan token ke LocalStorage (Untuk standar Enterprise di production, disarankan menggunakan HTTP-Only Cookies)
  setToken: (token: string) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("simtara_access_token", token);
    }
  },

  getToken: () => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("simtara_access_token");
    }
    return null;
  },

  logout: () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("simtara_access_token");
      window.location.href = "/login";
    }
  },
};
