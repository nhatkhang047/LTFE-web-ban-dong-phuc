export interface MockUserAccount {
  id: string;
  fullName: string;
  email: string;
  password: string;
  phone: string;
  gender: '' | 'male' | 'female' | 'other';
  dateOfBirth: string;
  company: string;
  address: string;
  role?: 'customer' | 'admin';
}

export const defaultLocalUsers: MockUserAccount[] = [
  {
    id: '1',
    fullName: 'Nguyễn Minh Quân',
    email: 'demo@verde.vn',
    password: '123456',
    phone: '0912345678',
    gender: 'male',
    dateOfBirth: '1998-05-15',
    company: 'Công ty Cổ phần VERDE',
    address: 'TP. Hồ Chí Minh',
    role: 'customer',
  },
  {
    id: '2',
    fullName: 'Quản trị viên VERDE',
    email: 'admin@verde.vn',
    password: '123456',
    phone: '18006868',
    gender: 'other',
    dateOfBirth: '1995-01-01',
    company: 'Xưởng May Đồng Phục VERDE',
    address: 'Hà Nội',
    role: 'admin',
  },
];
