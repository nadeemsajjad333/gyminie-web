
// utils/auth.js
export const setAuthData = (token, user) => {
  localStorage.setItem('token', token)
  localStorage.setItem('user', JSON.stringify(user))
}

export const getAuthToken = () => {
  return localStorage.getItem('token')
}

export const getUser = () => {
  const user = localStorage.getItem('user')
  // console.log('user before JSON Parse: ', user);
  return user ? JSON.parse(user) : null
}

export const clearAuthData = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}
