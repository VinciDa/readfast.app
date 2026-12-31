import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { instrumentSans, literata } from "@/lib/fonts";
import "./blog.css";

export default function BlogLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`${literata.variable} ${instrumentSans.variable} blog-shell`}
    >
      <Navbar />
      {children}
      <Footer />
    </div>
  );
}
