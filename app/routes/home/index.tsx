import { Button, Spacer } from "@heroui/react";
import type { Route } from "./+types";

export function meta({}: Route.MetaArgs) {
    return [
        { title: "Home Page" },
        { name: "description", content: "HRMS Dashboard" },
    ];
}

export default function Home() {
    return (
        <main className="flex">
            <Button className="bg-secondary/20 text-secondary">Cancel</Button>
            <Spacer x={3} />
            <Button className="bg-primary text-white">Submit</Button>
        </main>
    );
}
