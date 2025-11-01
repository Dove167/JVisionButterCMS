export default function LoginLayout({ children }) {
  // Redirect for authenticated users is now handled client-side in page.js
  // This prevents redirect loops with the middleware
  return (
    <div className="min-h-screen">
      {children}
    </div>
  );
}
