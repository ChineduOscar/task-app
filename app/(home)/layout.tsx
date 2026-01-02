import '../../app/globals.css';
import { Suspense } from 'react';
// import Header from '../common/Header';
import CustomLoader from '../component/CustomLoader';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <Suspense fallback={<CustomLoader />}>
        {/* <Header /> */}
        {children}
      </Suspense>
    </div>
  );
}
