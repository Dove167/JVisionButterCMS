import AdminHeader from "./components/AdminHeader";

export default function AdminLayout({ children }) {
  // Authentication is now handled by middleware.js at the project root
  // Middleware will redirect unauthenticated users to /admin/login
  return (
    <div className="min-h-screen bg-gray-900">
      <AdminHeader />
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {children}
      </main>
    </div>
  );
}
