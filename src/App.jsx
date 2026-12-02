// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout";
import DashboardPage from "./components/pages/DashboardPage";
import TasksPage from "./components/pages/TasksPage";
import PlannerPage from "./components/pages/PlannerPage";
import FinancePage from "./components/pages/FinancePage";
import NotesPage from "./components/pages/NotesPage";
import StyleGuidePage from "./components/pages/StyleGuidePage";
import AppProviders from "./features/AppProviders";


export default function App() {
  return (
    <AppProviders>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/tasks" element={<TasksPage />} />
            <Route path="/planner" element={<PlannerPage />} />
            <Route path="/finance" element={<FinancePage />} />
            <Route path="/notes" element={<NotesPage />} />
            <Route path="/style-guide" element={<StyleGuidePage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProviders>
  );
}
