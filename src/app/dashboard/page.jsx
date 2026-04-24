import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const DashboardPage = async () => {
    const session = await auth.api.getSession({
        headers: await headers()
    });

    const user = session?.user;

    if (!user) {
        redirect("/auth/signin")
    }
    return (
        <div className="h-screen flex items-center justify-center">
            <h1>Welcome to Dashboard {user?.name}</h1>
        </div>
    );
};

export default DashboardPage;