export interface DummyUser {
  email: string;
  password: string;
  name: string;
  role: string;
}

export const DUMMY_USERS: DummyUser[] = [
  {
    email: 'admin@sekolah.sch.id',
    password: 'password123',
    name: 'Pak Ahmad',
    role: 'Administrator',
  },
  {
    email: 'guru@sekolah.sch.id',
    password: 'guru123',
    name: 'Bu Siti',
    role: 'Guru Pengajar',
  },
  {
    email: 'operator@sekolah.sch.id',
    password: 'operator123',
    name: 'Pak Budi',
    role: 'Operator Sekolah',
  },
];
