import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
