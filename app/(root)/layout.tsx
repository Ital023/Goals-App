import { ModeToggle } from "@/components/shared/mode-toggle";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex h-screen flex-col relative">
      <div className="hidden md:block fixed bottom-4 right-4 z-50">
        <ModeToggle />
      </div>
      <main className="flex-1 wrapper">{children}</main>
    </div>
  );
}
