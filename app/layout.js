import "./globals.css";

export const metadata = {
  title: "Chat Assistant",
  description: "Generate short, natural replies in the tone you choose.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
