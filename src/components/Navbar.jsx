import Link from "next/link";

const Navbar = () => {
    return (
        <div className="pt-10 pb-5 border-b border-gray-200">
            <div className="container mx-auto flex justify-between">
                <div className="">
                    <Link href={"/"} className="font-bold">Better AUTH</Link>
                </div>

                <div className="flex flex-row gap-1">
                    <Link href={"/auth/signup"} className="text-sm bg-blue-500 text-white font-bold px-5 py-2 rounded-sm">Sign Up</Link>
                    <Link href={"/auth/signin"} className="text-sm bg-green-500 text-white font-bold px-5 py-2 rounded-sm">Sign In</Link>
                </div>
            </div>
        </div>
    );
};

export default Navbar;