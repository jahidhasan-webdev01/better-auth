"use client"

import { signOut, useSession } from "@/lib/auth-client";
import Link from "next/link";

const Navbar = () => {
    const { data, isPending } = useSession();

    const navLinks = [
        {
            path: "/about",
            name: "About"
        },
        {
            path: "/dashboard",
            name: "Dashboard"
        }
    ]

    return (
        <div className="pt-10 pb-5 border-b border-gray-200">
            <div className="container mx-auto flex justify-between items-baseline">
                <div className="">
                    <Link href={"/"} className="font-bold">Better AUTH</Link>
                </div>

                <div className="flex gap-4">
                    {
                        navLinks.map((nav, index) =>
                            <Link
                                key={index}
                                href={nav.path}
                                className="font-medium"
                            >
                                {nav.name}
                            </Link>)
                    }
                </div>

                <div className="flex flex-row gap-1">
                    {
                        isPending ?
                            <div className="text-sm font-bold">loading...</div>
                            :
                            data?.user ?
                                <button
                                    onClick={() => signOut()}
                                    className="text-sm bg-red-500 text-white font-bold px-5 py-2 rounded-sm">Sign Out</button>
                                :
                                <>
                                    <Link href={"/auth/signup"} className="text-sm bg-blue-500 text-white font-bold px-5 py-2 rounded-sm">Sign Up</Link>
                                    <Link href={"/auth/signin"} className="text-sm bg-green-500 text-white font-bold px-5 py-2 rounded-sm">Sign In</Link>
                                </>
                    }

                </div>
            </div>
        </div>
    );
};

export default Navbar;