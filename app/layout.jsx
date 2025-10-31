import disableDevtool from 'disable-devtool';
import './globals.css';
import { DM_Sans } from 'next/font/google';
import { headers } from 'next/headers';
import 'antd/dist/reset.css';
import { optimisticFont } from './fonts';

const dmSans = DM_Sans({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
});

export { generateMetadata } from './generateMetadata';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${dmSans.className} ${optimisticFont.variable}`} >
        {children}
      </body>
    </html>
  );
}
