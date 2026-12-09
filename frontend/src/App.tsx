import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { MainLayout } from "./layouts";
import { DetailPage, DriversPage, OverviewPage, SessionsPage, TracksPage } from "./pages";

export const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<OverviewPage />} />
          <Route path="/sessions" element={<SessionsPage />} />
          <Route
            path="/sessions/:id"
            element={<DetailPage resourceName="Session" backTo="/sessions" />}
          />
          <Route path="/tracks" element={<TracksPage />} />
          <Route
            path="/tracks/:id"
            element={<DetailPage resourceName="Track" backTo="/tracks" />}
          />
          <Route path="/drivers" element={<DriversPage />} />
          <Route
            path="/drivers/:id"
            element={<DetailPage resourceName="Driver" backTo="/drivers" />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;