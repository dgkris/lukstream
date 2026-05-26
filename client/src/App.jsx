import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { ToastProvider } from './components/Toast'
import Layout from './components/Layout'

import Login from './pages/Login'

// Admin pages
import AdminDashboard from './pages/admin/Dashboard'
import AdminPublishers from './pages/admin/Publishers'
import AdminWidgets from './pages/admin/Widgets'
import AdminSellers from './pages/admin/Sellers'
import AdminMerchants from './pages/admin/Merchants'
import AdminAffiliates from './pages/admin/Affiliates'
import AdminStreams from './pages/admin/Streams'
import AdminCelebrities from './pages/admin/Celebrities'
import AdminLooks from './pages/admin/Looks'
import AdminProducts from './pages/admin/Products'
import AdminAnalytics from './pages/admin/Analytics'
import AdminConversions from './pages/admin/Conversions'
import AdminHealth from './pages/admin/Health'
import AdminUsers from './pages/admin/Users'
import AdminAudit from './pages/admin/Audit'
import AdminSettings from './pages/admin/Settings'

// Publisher pages
import PublisherDashboard from './pages/publisher/Dashboard'
import PublisherWidgets from './pages/publisher/Widgets'
import PublisherConversions from './pages/publisher/Conversions'

// Seller pages
import SellerDashboard from './pages/seller/Dashboard'
import SellerProducts from './pages/seller/Products'
import SellerConversions from './pages/seller/Conversions'

const ADMIN_ROLES = ['SUPER_ADMIN', 'EDITOR', 'ANALYST']

function RequireAuth({ children, roles }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (roles && !roles.includes(user.role)) {
    if (user.role === 'PUBLISHER_ADMIN') return <Navigate to="/publisher" replace />
    if (user.role === 'SELLER_ADMIN') return <Navigate to="/seller" replace />
    return <Navigate to="/login" replace />
  }
  return children
}

function RootRedirect() {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (ADMIN_ROLES.includes(user.role)) return <Navigate to="/admin" replace />
  if (user.role === 'PUBLISHER_ADMIN') return <Navigate to="/publisher" replace />
  if (user.role === 'SELLER_ADMIN') return <Navigate to="/seller" replace />
  return <Navigate to="/login" replace />
}

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route path="/admin" element={
            <RequireAuth roles={ADMIN_ROLES}>
              <Layout role="admin" />
            </RequireAuth>
          }>
            <Route index element={<AdminDashboard />} />
            <Route path="publishers" element={<AdminPublishers />} />
            <Route path="widgets" element={<AdminWidgets />} />
            <Route path="sellers" element={<AdminSellers />} />
            <Route path="merchants" element={<AdminMerchants />} />
            <Route path="affiliates" element={<AdminAffiliates />} />
            <Route path="streams" element={<AdminStreams />} />
            <Route path="celebrities" element={<AdminCelebrities />} />
            <Route path="looks" element={<AdminLooks />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="analytics" element={<AdminAnalytics />} />
            <Route path="conversions" element={<AdminConversions />} />
            <Route path="health" element={<AdminHealth />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="audit" element={<AdminAudit />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>

          <Route path="/publisher" element={
            <RequireAuth roles={['PUBLISHER_ADMIN']}>
              <Layout role="publisher" />
            </RequireAuth>
          }>
            <Route index element={<PublisherDashboard />} />
            <Route path="widgets" element={<PublisherWidgets />} />
            <Route path="conversions" element={<PublisherConversions />} />
          </Route>

          <Route path="/seller" element={
            <RequireAuth roles={['SELLER_ADMIN']}>
              <Layout role="seller" />
            </RequireAuth>
          }>
            <Route index element={<SellerDashboard />} />
            <Route path="products" element={<SellerProducts />} />
            <Route path="conversions" element={<SellerConversions />} />
          </Route>

          <Route path="/" element={<RootRedirect />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </ToastProvider>
    </AuthProvider>
  )
}
