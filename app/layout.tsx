import { Outlet } from "react-router";
import Sidebar from "~/components/navigation/sidebar";
import { Navbar } from "./components/navigation/topbar";

const Layout = () => {
    return (
        <main className="flex h-screen overflow-hidden">
            <Sidebar />
            <div className="flex-1 overflow-y-auto">
                <Navbar />
                <div className="p-4">
                    <Outlet />
                </div>
            </div>
        </main>
    );
};

export default Layout;
