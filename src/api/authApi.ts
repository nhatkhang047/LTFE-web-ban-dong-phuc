import { defaultLocalUsers, type MockUserAccount } from '@/mock/users';

export type UserAccount = MockUserAccount;

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  fullName: string;
  email: string;
  password: string;
}

export interface UpdateProfileRequest {
  fullName: string;
  email: string;
  phone: string;
  gender: '' | 'male' | 'female' | 'other';
  dateOfBirth: string;
  company?: string;
  address?: string;
}

const apiBaseUrl = 'http://localhost:3001';
const localUsersKey = 'verde_local_users';

function loadLocalUsers(): UserAccount[] {
  try {
    const rawData = window.localStorage.getItem(localUsersKey);
    if (!rawData) {
      return defaultLocalUsers;
    }
    const parsedData = JSON.parse(rawData);
    if (Array.isArray(parsedData) && parsedData.length > 0) {
      const userList = parsedData as UserAccount[];
      const hasAdmin = userList.some(function (user) {
        return user.email.toLowerCase() === 'admin@verde.vn';
      });
      if (!hasAdmin) {
        return [...userList, defaultLocalUsers[1]];
      }
      return userList;
    }
    return defaultLocalUsers;
  } catch {
    return defaultLocalUsers;
  }
}

function saveLocalUsers(userList: UserAccount[]) {
  try {
    window.localStorage.setItem(localUsersKey, JSON.stringify(userList));
  } catch {
    return;
  }
}

export async function loginUserApi(loginData: LoginRequest): Promise<UserAccount> {
  const cleanEmail = loginData.email.trim().toLowerCase();

  try {
    const response = await fetch(
      apiBaseUrl + '/users?email=' + encodeURIComponent(cleanEmail)
    );

    if (!response.ok) {
      throw new Error('Không thể kết nối tới máy chủ đăng nhập.');
    }

    const userList = (await response.json()) as UserAccount[];
    const matchedUser = userList.find(function (user) {
      return user.email.toLowerCase() === cleanEmail && user.password === loginData.password;
    });

    if (!matchedUser) {
      throw new Error('Email hoặc mật khẩu không chính xác.');
    }

    return matchedUser;
  } catch (error) {
    if (error instanceof TypeError) {
      const localList = loadLocalUsers();
      const matchedLocal = localList.find(function (user) {
        return user.email.toLowerCase() === cleanEmail && user.password === loginData.password;
      });

      if (!matchedLocal) {
        throw new Error('Email hoặc mật khẩu không chính xác.');
      }

      return matchedLocal;
    }

    throw error;
  }
}

export async function registerUserApi(registerData: RegisterRequest): Promise<UserAccount> {
  const cleanEmail = registerData.email.trim().toLowerCase();
  const cleanFullName = registerData.fullName.trim();

  try {
    const checkResponse = await fetch(
      apiBaseUrl + '/users?email=' + encodeURIComponent(cleanEmail)
    );

    if (checkResponse.ok) {
      const existingList = (await checkResponse.json()) as UserAccount[];
      const alreadyExists = existingList.some(function (user) {
        return user.email.toLowerCase() === cleanEmail;
      });

      if (alreadyExists) {
        throw new Error('Email này đã được đăng ký. Vui lòng sử dụng email khác.');
      }
    }

    const newUserPayload = {
      fullName: cleanFullName,
      email: cleanEmail,
      password: registerData.password,
      phone: '',
      gender: '',
      dateOfBirth: '',
      company: '',
      address: '',
    };

    const createResponse = await fetch(apiBaseUrl + '/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newUserPayload),
    });

    if (!createResponse.ok) {
      throw new Error('Không thể tạo tài khoản mới. Vui lòng thử lại.');
    }

    const createdUser = (await createResponse.json()) as UserAccount;
    return createdUser;
  } catch (error) {
    if (error instanceof TypeError) {
      const localList = loadLocalUsers();
      const alreadyExists = localList.some(function (user) {
        return user.email.toLowerCase() === cleanEmail;
      });

      if (alreadyExists) {
        throw new Error('Email này đã được đăng ký. Vui lòng sử dụng email khác.');
      }

      const createdLocalUser: UserAccount = {
        id: String(Date.now()),
        fullName: cleanFullName,
        email: cleanEmail,
        password: registerData.password,
        phone: '',
        gender: '',
        dateOfBirth: '',
        company: '',
        address: '',
      };

      const nextList = [...localList, createdLocalUser];
      saveLocalUsers(nextList);
      return createdLocalUser;
    }

    throw error;
  }
}

export async function updateUserProfileApi(
  userId: string,
  profileData: UpdateProfileRequest
): Promise<UserAccount> {
  try {
    const response = await fetch(apiBaseUrl + '/users/' + encodeURIComponent(userId), {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(profileData),
    });

    if (!response.ok) {
      throw new Error('Không thể cập nhật thông tin trên máy chủ.');
    }

    const updatedUser = (await response.json()) as UserAccount;
    return updatedUser;
  } catch (error) {
    if (error instanceof TypeError) {
      const localList = loadLocalUsers();
      let updatedLocalUser: UserAccount | null = null;

      const nextList = localList.map(function (user) {
        if (user.id === userId) {
          updatedLocalUser = {
            ...user,
            fullName: profileData.fullName,
            email: profileData.email,
            phone: profileData.phone,
            gender: profileData.gender,
            dateOfBirth: profileData.dateOfBirth,
            company: profileData.company ?? user.company,
            address: profileData.address ?? user.address,
          };
          return updatedLocalUser;
        }
        return user;
      });

      saveLocalUsers(nextList);

      if (updatedLocalUser) {
        return updatedLocalUser;
      }

      return {
        id: userId,
        fullName: profileData.fullName,
        email: profileData.email,
        password: '',
        phone: profileData.phone,
        gender: profileData.gender,
        dateOfBirth: profileData.dateOfBirth,
        company: profileData.company ?? '',
        address: profileData.address ?? '',
      };
    }

    throw error;
  }
}
