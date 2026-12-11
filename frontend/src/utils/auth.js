export const clearAuth = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
  localStorage.removeItem('selectedCareer')
  localStorage.removeItem('assessmentResult')

  Object.keys(localStorage)
    .filter(key => key.startsWith('roadmapProgress_'))
    .forEach(key => localStorage.removeItem(key))
}

export const logout = (navigate) => {
  clearAuth()
  navigate('/login', { replace: true })
}