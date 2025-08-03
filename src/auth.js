export const login = (email, password) => {
  if (email === 'test11@gmail.com' && password === 'pass123') {
    localStorage.setItem('loggedIn', 'true');
    return true;
  }
  return false;
};

export const isLoggedIn = () => {
  return localStorage.getItem('loggedIn') === 'true';
};
