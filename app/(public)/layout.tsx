import { getProfile } from "@/service/getProfile";
import Navbar from "./_components/shared/Navbar";
import Footer from "./_components/shared/Footer";

export default async function PrimaryLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const user = await getProfile();
    console.log(user);
    return (
        <main>
            <Navbar user={user} />
            {children}
            {/* <Footer /> */}
        </main>
    );
}
