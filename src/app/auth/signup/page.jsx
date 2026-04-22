"use client"
import { authClient } from "@/lib/auth-client";

const SignUpPage = () => {
    const handleCreateUser = async () => {

        const { data, error } = await authClient.signUp.email({
            name: "Jahid Hasan",
            email: "jahidhasan6484@gmail.com",
            password: "ABC@123456"
        });

        console.log("Data: ", data);
        console.log("Error: ", error);
    }
    return (
        <div className="h-screen flex flex-col items-center justify-center">
            <h1>This is sign up form</h1>
            <button
                onClick={() => handleCreateUser()}
                className="btn btn-sm btn-primary mt-10"
            >
                Create User
            </button>
        </div>
    );
};

export default SignUpPage;