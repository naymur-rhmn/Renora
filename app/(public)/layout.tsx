import { getProfile } from "@/service/getProfile";
import Footer from "./_components/Footer";
import Navbar from "./_components/Navbar";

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
      <Footer />
    </main>
  );
}
