export const useCategories = () => {
  const categories = [
    { name: 'Medical Exams', slug: 'medical-exams' },
    { name: 'Careers', slug: 'careers' },
    { name: 'Finance', slug: 'finance' }
  ]
  const tags = ['USMLE', 'PLAB', 'MCAT', 'study abroad', 'medical licensing', 'doctors']
  
  return { categories, tags }
}
