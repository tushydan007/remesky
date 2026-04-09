import { Outlet } from "react-router-dom";
import { Toaster } from "sonner";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <Toaster
        position="top-right"
        richColors
        toastOptions={{
          style: {
            background: "#1e1e22",
            border: "1px solid #3f3f46",
            color: "#fafafa",
          },
        }}
      />
    </div>
  );
}
