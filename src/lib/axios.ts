import { BASE_URL, OPEN_ENDPOINTS } from "@/utils/constants/endpoints";
import Axios, {
  type AxiosError,
  type AxiosResponse,
  type AxiosInstance,
  type InternalAxiosRequestConfig,
} from "axios";

// Abstracted interceptor logic for requests
const configureRequestInterceptor = (
  axiosInstance: AxiosInstance,
  token?: string
) => {
  axiosInstance.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      const isOpenEndpoint = config.url
        ? OPEN_ENDPOINTS.some((endpoint) => config.url!.includes(endpoint))
        : false;
      if (!(token == null || token.trim() == "") && !isOpenEndpoint) {
        config.headers.Authorization = token;
      } else {
        delete config.headers.Authorization;
      }
      return config;
    },
    (error: AxiosError) => Promise.reject(error)
  );
};

// Abstracted interceptor logic for responses
const configureResponseInterceptor = (axiosInstance: AxiosInstance) => {
  axiosInstance.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
      // Change according to your apis
      const errorObject = error.response?.data ?? null;
      return Promise.reject(errorObject);
    }
  );
};

function axios() {
  return Axios.create({
    baseURL: BASE_URL,
    headers: {
      "Content-Type": "application/json",
    },
    timeout: 5000,
  });
}

type ProblemDetailsError = {
  title: string;
  detail: string;
  status: number;
  traceId: string;
  type: string;
};

function isProblemDetailsError(error: any): error is ProblemDetailsError {
  return error != null && error.title != null && error.type != null;
}

export {
  configureRequestInterceptor,
  configureResponseInterceptor,
  isProblemDetailsError,
  axios,
};
export type { AxiosError, AxiosResponse, ProblemDetailsError };
