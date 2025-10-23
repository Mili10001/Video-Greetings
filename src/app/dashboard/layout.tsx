import { Header } from "@/components/shared/Header";
import { Footer } from "@/components/shared/Footer";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <Header />
      </header>
      <main className="flex-1 bg-secondary/50">
        <div className="container py-8 md:py-12">
            {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}
