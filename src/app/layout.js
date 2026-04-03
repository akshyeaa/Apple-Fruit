import "./globals.css";

export const metadata = {
  title: "Apple Metamorphosis",
  description: "A full-screen immersive scroll experience.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased bg-black text-white">
      <body className="min-h-full flex flex-col m-0 p-0 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
