import { Mali } from 'next/font/google';

const mali = Mali({
  subsets: ['thai', 'latin'],
  weight: ['400', '500', '600', '700'],
});

export const metadata = {
  title: 'Reels Mission - Shopee Affiliate Program',
  description: 'ระบบส่งลิงก์เรียวและภารกิจกดคืนเพื่อนสไตล์มินิมอลแมว 4 สี',
};

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body className={mali.className} style={{ margin: 0, padding: 0, backgroundColor: '#FFF8F3' }}>
        {children}
      </body>
    </html>
  );
}
