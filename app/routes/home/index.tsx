import type { Route } from "./+types";

export function meta({}: Route.MetaArgs) {
    return [
        { title: "Home Page" },
        { name: "description", content: "HRMS Dashboard" },
    ];
}

export default function Home() {
    return (
        <main className="flex h-screen">
        </main>
    );
}
