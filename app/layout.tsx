import "./globals.css";
import BackgroundStack from "@/components/BackgroundStack";

export const metadata = {
  title: "M. Masoom Tariq",
  description: "Full Stack Developer | AI Engineer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="relative isolate bg-transparent text-white antialiased">
        <BackgroundStack />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
