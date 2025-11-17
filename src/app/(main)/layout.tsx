import RootLayout from "@/src/components/common/rootLayout";
import Footer from "@/src/components/footer";
import Header from "@/src/components/header";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RootLayout>
      <Header />
      <main className="">{children}</main>
      {/* <Footer /> */}
    </RootLayout>
  );
}
