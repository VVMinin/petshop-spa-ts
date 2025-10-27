const API_URL = 'http://localhost:3001';

interface Auth {

  login: string;

  password: string;

}


const json = (res:Response) => {
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return res.json();
};

const generateSession = () =>
  `${Date.now()}-${Math.random().toString(36).substring(2, 10)}`;

export const server = {
  async Auth({ login, password }:Auth) {
    const existing = await fetch(`${API_URL}/users?login=${encodeURIComponent(login)}`).then(json);
    if (existing.length > 0) {
      throw new Error('Пользователь с таким логином уже существует');
    }

    const user = await fetch(`${API_URL}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        login,
        password,
        role_id: "1",
      }),
    }).then(json);

    return user;
  },

  async login({ login, password }:Auth) {
    const users = await fetch(
      `${API_URL}/users?login=${encodeURIComponent(login)}&password=${encodeURIComponent(password)}`
    ).then(json);

    if (users.length === 0) {
      throw new Error('Неверный логин или пароль');
    }

    const user = users[0];
    const session = generateSession();

    localStorage.setItem('session', session);
    localStorage.setItem('user', JSON.stringify({ id: user.id, login: user.login, role_id: user.role_id }));

    return { ...user, session };
  },

  async logout() {
    localStorage.removeItem('session');
    localStorage.removeItem('user');
    localStorage.removeItem('cart');
    return true;
  },

  async getProducts() {
    return fetch(`${API_URL}/products`).then(json);
  },

  async getProduct(id:string) {
    return fetch(`${API_URL}/products/${id}`).then(json);
  },

  async addProduct(product:object) {
    return fetch(`${API_URL}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product),
    }).then(json);
  },

  async updateProduct(id:string, product:object) {
    return fetch(`${API_URL}/products/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product),
    }).then(json);
  },

  async deleteProduct(id:string) {
    return fetch(`${API_URL}/products/${id}`, { method: 'DELETE' }).then(() => true);
  },
};
