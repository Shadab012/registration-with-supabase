import RootLayout from "@/src/components/common/rootLayout";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RootLayout>
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        {children}
      </div>
    </RootLayout>
  );
}
