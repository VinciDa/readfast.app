import { instrumentSans } from "@/lib/fonts";

export default function ToolsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={`${instrumentSans.variable} ${instrumentSans.className}`}>
      {children}
    </div>
  );
}
