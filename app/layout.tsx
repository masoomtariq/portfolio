import "./globals.css";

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
      <body className="bg-transparent text-white antialiased">{children}</body>
    </html>
  );
}
