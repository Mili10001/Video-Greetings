import { Header } from "@/components/shared/Header";
import { Footer } from "@/components/shared/Footer";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  // This is a mock. In a real app, this would be a real user object from a session.
  const user = { name: "Jane Doe", email: "jane@example.com", isAdmin: true };

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
            <Header />
        </div>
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
