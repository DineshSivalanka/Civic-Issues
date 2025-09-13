export interface User {
  id: string;
  username: string;
  role: 'worker' | 'municipality' | 'commissioner';
  department?: string;
  name: string;
  password?: string; // Optional for mock users
}

export interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}
