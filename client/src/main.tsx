import React from "react";
import ReactDOM from 'react-dom/client'
// import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { ConfigProvider, theme } from "antd";
// import "antd/dist/reset.css"

import App from "./App";

const queryClient = new QueryClient()

ReactDOM.createRoot(
  document.getElementById('root')!
).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      {/* <BrowserRouter> */}
        {/* <ConfigProvider theme={{ algorithm: theme.defaultAlgorithm}}> */}
          <App />
        {/* </ConfigProvider> */}
      {/* </BrowserRouter> */}
    </QueryClientProvider>
  </React.StrictMode>
)