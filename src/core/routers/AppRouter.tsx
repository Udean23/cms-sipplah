import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LoginPage from '../../views/Pages/Login/LoginPage';
import DashboardPage from '../../views/Pages/Dashboard/DashboardPage';
import StudentListPage from '../../views/Pages/Students/StudentListPage';
import StudentDetailPage from '../../views/Pages/Students/StudentDetailPage';
import ClassListPage from '../../views/Pages/Classes/ClassListPage';
import ClassDetailPage from '../../views/Pages/Classes/ClassDetailPage';
import ViolationListPage from '../../views/Pages/Violations/ViolationListPage';
import AddViolationPage from '../../views/Pages/Violations/AddViolationPage';
import ViolationCategoryPage from '../../views/Pages/Violations/ViolationCategoryPage';

const routes = [
  { path: '/', element: <LoginPage /> },
  { path: '/dashboard', element: <DashboardPage /> },
  { path: '/students', element: <StudentListPage /> },
  { path: '/students/:id', element: <StudentDetailPage /> },
  { path: '/classes', element: <ClassListPage /> },
  { path: '/classes/:id', element: <ClassDetailPage /> },
  { path: '/violations', element: <ViolationListPage /> },
  { path: '/violations/new', element: <AddViolationPage /> },
  { path: '/violations/categories', element: <ViolationCategoryPage /> },
];

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        {routes.map(({ path, element }) => (
          <Route key={path} path={path} element={element} />
        ))}
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
