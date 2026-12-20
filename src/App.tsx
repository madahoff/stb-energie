import { BrowserRouter } from "react-router-dom";
import AppProviders from "./AppProviders";
import ScrollToTop from "./components/layout/ScrollToTop";
import AppRoutes from "./routes";

const App = () => (
  <AppProviders>
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ScrollToTop />
      <AppRoutes />
    </BrowserRouter>
  </AppProviders>
);

export default App;
