import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoggedInLayout from "@/pages/LoggedInLayout";
import LoginLayout from "./pages/LoginLayout";
import RegisterExaminer from "./pages/RegisterExaminer";
import { ThemeProvider } from "./components/theme-provider";
import { ExaminerLoginPage, OfficerLoginPage } from "./pages/Login";
import { Toaster } from "@/components/ui/sonner";
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import Examiner from "./pages/Examiner";
import RegisterOfficer from "./pages/RegisterOfficer";
import ExaminersList from "./pages/ExaminersList";
import { queryClient } from "./lib/queryClient";
import { UserContextProvider } from "./components/user-context";
import { ExaminerPasswordReset } from "./pages/ExaminerPasswordReset";
import { ExaminerListFilterContext } from "./components/examiner-list-filter-context";
import { OfficerPasswordReset } from "./pages/OfficerPasswordReset";

export default function App() {
  return (
    <ThemeProvider defaultTheme="system">
    <QueryClientProvider client={queryClient}>
    <UserContextProvider>
    <ExaminerListFilterContext>
    <Toaster
      position="bottom-right"
      swipeDirections={['right', 'bottom']}
    />
    <ReactQueryDevtools />
    <BrowserRouter>
      <Routes>

        <Route path="/register" element={<LoginLayout />} >
          <Route path="examiner" element={<RegisterExaminer />}>
          </Route>
        </Route>

        <Route path="/register/officer" element={<LoggedInLayout />}>
          <Route index element={<RegisterOfficer />} />
        </Route>

        <Route path="/password-reset" element={<LoginLayout />} >
          <Route path="examiner" element={<ExaminerPasswordReset />}>
          </Route>
          <Route path="officer" element={<OfficerPasswordReset />}>
          </Route>
        </Route>

        <Route path="/login" element={<LoginLayout />} >
          <Route path="examiner" element={<ExaminerLoginPage />}>
          </Route>
          <Route path="officer" element={<OfficerLoginPage />}>
          </Route>
        </Route>

        <Route path="/examiners" element={<LoggedInLayout />} >
          <Route index element={<ExaminersList />}>
          </Route>
          <Route path=":id" element={<Examiner />}>
          </Route>
        </Route>

        <Route path="*" element={<Navigate to='/login/examiner' replace />}>
        </Route>

      </Routes>
    </BrowserRouter>
    </ExaminerListFilterContext>
    </UserContextProvider>
    </QueryClientProvider>
    </ThemeProvider>
  );
}
