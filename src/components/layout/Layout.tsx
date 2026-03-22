import type { PropsWithChildren } from 'react';
import Footer from './Footer';
import Navbar from './Navbar';

const Layout = ({ children }: PropsWithChildren) => (
  <div className="relative min-h-screen overflow-hidden">
    <div className="pointer-events-none absolute inset-0 -z-10">
      <div className="page-noise opacity-60" />
      <div className="absolute left-[-8rem] top-0 h-72 w-72 rounded-full bg-[rgba(226,189,169,0.26)] blur-3xl" />
      <div className="absolute right-[-6rem] top-28 h-80 w-80 rounded-full bg-[rgba(201,214,194,0.22)] blur-3xl" />
      <div className="absolute bottom-[-6rem] left-1/3 h-72 w-72 rounded-full bg-[rgba(209,219,240,0.18)] blur-3xl" />
    </div>
    <Navbar />
    <main className="relative z-10 flex-1 pb-20 pt-24 sm:pt-28">{children}</main>
    <Footer />
  </div>
);

export default Layout;
