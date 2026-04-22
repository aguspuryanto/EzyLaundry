/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { RouterProvider, createBrowserRouter, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './components/AuthProvider';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Orders from './pages/Orders';
import Attendance from './pages/Attendance';
import Finance from './pages/Finance';
import Profile from './pages/Profile';
import Customers from './pages/Customers';
import Notifications from './pages/Notifications';
import Payment from './pages/Payment';

const ProtectedRoute = ({ children, requiredRoles }: { children: React.ReactNode, requiredRoles?: string[] }) => {
  const { user, profile, loading } = useAuth();
  
  if (loading) return <div className="h-screen bg-slate-50 flex items-center justify-center"><div className="w-8 h-8 md:w-12 md:h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div></div>;
  if (!user) return <Navigate to="/login" replace />;
  if (requiredRoles && profile && !requiredRoles.includes(profile.role)) {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/pay/:orderId',
    // Public facing payment link for customers
    element: <Payment />
  },
  {
    path: '/',
    element: <ProtectedRoute><Layout /></ProtectedRoute>,
    children: [
      { 
        index: true, 
        element: <Dashboard /> 
      },
      { 
        path: 'orders', 
        element: <Orders /> 
      },
      {
        path: 'customers',
        element: <ProtectedRoute requiredRoles={['owner', 'cashier']}><Customers /></ProtectedRoute>
      },
      {
        path: 'notifications',
        element: <ProtectedRoute requiredRoles={['owner', 'cashier']}><Notifications /></ProtectedRoute>
      },
      { 
        path: 'attendance', 
        element: <Attendance /> 
      },
      { 
        path: 'finance', 
        element: <ProtectedRoute requiredRoles={['owner', 'cashier']}><Finance /></ProtectedRoute> 
      },
      { 
        path: 'profile', 
        element: <Profile /> 
      }
    ]
  }
]);

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}
