import { Metadata } from 'next';
import StaffDirectory from '@/components/faculty/StaffDirectory';

export const metadata: Metadata = {
  title: 'Faculty | Milagres PU College',
};

export default function FacultyPage() {
  return (
    <div className="container section-padding">
      <h1 className="section-title">Our Faculty</h1>
      <StaffDirectory />
    </div>
  );
}
