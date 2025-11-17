import RootLayout from "@/src/components/common/rootLayout";
import DashboardWrapper from "@/src/components/dashboard/dashboardWrapper";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RootLayout>
      <DashboardWrapper>{children}</DashboardWrapper>
    </RootLayout>
  );
}
