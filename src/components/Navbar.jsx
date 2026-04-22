import Link from "next/link";

const Navbar = () => {
    return (
        <div className="bg-base-100 shadow-sm">
            <div className="container mx-auto navbar">
                <div className="navbar-start">
                    <Link href={"/"} className="font-bold">Better AUTH</Link>
                </div>
                
                <div className="navbar-end">
                    <Link href={"/auth/signup"} className="btn btn-sm btn-primary">Sign Up</Link>
                </div>
            </div>
        </div>
    );
};
 
export default Navbar;