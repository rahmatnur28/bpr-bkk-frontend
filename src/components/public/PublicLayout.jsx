import PublicNavbar from './PublicNavbar';
import PublicFooter from './PublicFooter';
import { Outlet } from 'react-router-dom';

export default function PublicLayout() {
  return (
    <>
      <PublicNavbar />
      <main className="max-w-6xl mx-auto px-4 py-8">{<Outlet />}</main>
      <PublicFooter />
    </>
  );
}