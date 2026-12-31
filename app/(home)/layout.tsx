import { literata } from "@/lib/fonts";

export default function HomeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={`${literata.variable} home-literata`}>{children}</div>
  );
}
