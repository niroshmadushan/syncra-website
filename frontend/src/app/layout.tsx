import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SYNCRA — Sri Lanka's #1 Business Management Solution",
  description:
    "All-in-one cloud POS, Inventory, Invoicing, Installments, Finance, Petty Cash, Warranty, Online Storefront & HR Payroll built for Sri Lankan SMEs.",
  icons: {
    icon: "/icons/favicon-32x32.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

