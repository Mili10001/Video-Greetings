import { Header } from "@/components/shared/Header";
import { Footer } from "@/components/shared/Footer";
import { ClientOnly } from "@/components/shared/ClientOnly";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <ClientOnly>
        <Header />
      </ClientOnly>
      <main className="flex-1 bg-secondary/50">
        <div className="container py-8 md:py-12">
            {children}
        </div>
      </main>
      <ClientOnly>
        <Footer />
      </ClientOnly>
    </div>
  );
}
