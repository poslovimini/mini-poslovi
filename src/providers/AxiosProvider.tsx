import { type ReactNode, createContext, useMemo } from "react";

import { type AxiosInstance } from "axios";

import {
  axios,
  configureRequestInterceptor,
  configureResponseInterceptor,
} from "@/lib/axios";

const AxiosContext = createContext<AxiosInstance>(axios());

const AxiosProvider = ({
  token,
  children,
}: {
  children: ReactNode;
  token?: string;
}) => {
  const axiosInstance: AxiosInstance = useMemo(() => {
    const getAxiosInstance = axios();

    // Apply interceptors
    configureRequestInterceptor(getAxiosInstance, token);
    configureResponseInterceptor(getAxiosInstance);

    return getAxiosInstance;
  }, [token]);

  return (
    <AxiosContext.Provider value={axiosInstance}>
      {children}
    </AxiosContext.Provider>
  );
};

export { AxiosContext, AxiosProvider };
