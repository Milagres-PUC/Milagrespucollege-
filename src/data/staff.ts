export type StaffMember = { name: string; photo: string };

export const principal: StaffMember = {
  name: 'Mr. Melwin A. Vas',
  photo: '/staff/principal.jpg',
};

// Teaching staff, in the order used on the earlier college website.
export const teachers: StaffMember[] = [
  { name: 'Mrs. Janitha', photo: '/staff/janitha.webp' },
  { name: 'Mrs. Priya Shetty', photo: '/staff/priya-shetty.webp' },
  { name: 'Mrs. Cheryl Pinto', photo: '/staff/cheryl-pinto.webp' },
  { name: 'Mrs. Sunitha Veigus', photo: '/staff/sunitha-veigus.webp' },
  { name: 'Mrs. Hilda Lobo', photo: '/staff/hilda-lobo.webp' },
  { name: 'Mrs. Shernaz Viyola', photo: '/staff/shernaz-viyola.webp' },
  { name: 'Mrs. Jyothi Rathna', photo: '/staff/jyothi-rathna.webp' },
  { name: 'Mrs. Avlin Suzan', photo: '/staff/avlin-suzan.webp' },
  { name: 'Mrs. Wilma Fernandes', photo: '/staff/wilma-fernandes.webp' },
  { name: 'Mrs. Reena Serrao', photo: '/staff/reena-serrao.webp' },
  { name: 'Mrs. Lidwin Fernandes', photo: '/staff/lidwin-fernandes.webp' },
  { name: 'Mr. Mustafa', photo: '/staff/mustafa.webp' },
  { name: 'Mr. Divakar Shetty', photo: '/staff/divakar-shetty.webp' },
];

export const supportingStaff: StaffMember[] = [
  { name: 'Mrs. Diana', photo: '/staff/diana.webp' },
  { name: 'Sharada', photo: '/staff/sharada.webp' },
  { name: 'Mrs. Swarnalatha', photo: '/staff/swarnalatha.webp' },
];
