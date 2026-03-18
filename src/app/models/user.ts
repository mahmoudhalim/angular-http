export interface User {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  gender: 'female' | 'male';
  phone: string;
  username: string;
  password: string;
  image?: string;
  university: string;
}
