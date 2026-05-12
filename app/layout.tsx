import "./globals.css";
import StarfieldBackgroundWrapper from "@/components/StarfieldBackgroundWrapper";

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
        <StarfieldBackgroundWrapper />
        {children}
      </body>
    </html>
  );
}
