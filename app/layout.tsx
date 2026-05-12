import "./globals.css";
import { BackgroundAnimation } from "@/components/BackgroundAnimation";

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
      <body className="bg-transparent text-white antialiased">
        <BackgroundAnimation />
        <div style={{ position: "relative", zIndex: 1 }}>
          {children}
        </div>
      </body>
    </html>
  );
}
