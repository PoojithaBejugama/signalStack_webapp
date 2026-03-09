import { FloatingNav } from "@/components/FloatingNav";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="min-h-screen">
      <FloatingNav />
      <main>
        <Outlet />
      </main>
    </div>
  );
}
