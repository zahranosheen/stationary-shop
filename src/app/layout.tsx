import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Stationery Shop",
  description: "Professional Stationery Store",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100">
        <Navbar />
        <main className="max-w-6xl mx-auto p-6">{children}</main>
      </body>
    </html>
  );
}