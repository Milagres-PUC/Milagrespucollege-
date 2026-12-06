export type StaffMember = { name: string; photo: string };

export const principal: StaffMember = {
  name: 'Mr. Melwin A. Vas',
  photo: '/images/principal/principal-card.jpg',
};

// Teaching staff, in the order used on the earlier college website.
export const teachers: StaffMember[] = [
  { name: 'Mrs. Janitha', photo: '/images/staff/janitha.webp' },
  { name: 'Mrs. Priya Shetty', photo: '/images/staff/priya-shetty.webp' },
  { name: 'Mrs. Cheryl Pinto', photo: '/images/staff/cheryl-pinto.webp' },
  { name: 'Mrs. Sunitha Veigus', photo: '/images/staff/sunitha-veigus.webp' },
  { name: 'Mrs. Hilda Lobo', photo: '/images/staff/hilda-lobo.webp' },
  { name: 'Mrs. Shernaz Viyola', photo: '/images/staff/shernaz-viyola.webp' },
  { name: 'Mrs. Jyothi Rathna', photo: '/images/staff/jyothi-rathna.webp' },
  { name: 'Mrs. Avlin Suzan', photo: '/images/staff/avlin-suzan.webp' },
  { name: 'Mrs. Wilma Fernandes', photo: '/images/staff/wilma-fernandes.webp' },
  { name: 'Mrs. Reena Serrao', photo: '/images/staff/reena-serrao.webp' },
  { name: 'Mrs. Lidwin Fernandes', photo: '/images/staff/lidwin-fernandes.webp' },
  { name: 'Mr. Mustafa', photo: '/images/staff/mustafa.webp' },
  { name: 'Mr. Divakar Shetty', photo: '/images/staff/divakar-shetty.webp' },
  { name: 'Miss Nowshin Banu', photo: '/images/staff/nowshin-banu.webp' },
];

export const supportingStaff: StaffMember[] = [
  { name: 'Mrs. Diana', photo: '/images/staff/diana.webp' },
  { name: 'Sharada', photo: '/images/staff/sharada.webp' },
  { name: 'Mrs. Swarnalatha', photo: '/images/staff/swarnalatha.webp' },
];
