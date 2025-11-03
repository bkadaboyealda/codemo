import './globals.css';
import { DM_Sans } from 'next/font/google';
import 'antd/dist/reset.css';
import { optimisticFont } from './fonts';

const dmSans = DM_Sans({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
});
export { generateMetadata } from './generateMetadata';

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${dmSans.className} ${optimisticFont.variable}`} >
        {children}
      </body>
    </html>
  );
}
