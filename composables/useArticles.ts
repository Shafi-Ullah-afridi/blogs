export const useArticles = () => {
  const fetchArticles = async (limit?: number) => {
    let query = queryContent('articles')
      .sort({ date: -1 })
      .where({ _extension: 'md' })
    if (limit) {
      query = query.limit(limit)
    }
    return await query.find()
  }

  const fetchArticleBySlug = async (slug: string) => {
    return await queryContent('articles', slug).findOne()
  }

  const fetchArticlesByCategory = async (category: string) => {
    return await queryContent('articles')
      .where({ category: { $icontains: category }, _extension: 'md' })
      .sort({ date: -1 })
      .find()
  }

  const fetchArticlesByTag = async (tag: string) => {
    return await queryContent('articles')
      .where({ tags: { $contains: tag }, _extension: 'md' })
      .sort({ date: -1 })
      .find()
  }

  return {
    fetchArticles,
    fetchArticleBySlug,
    fetchArticlesByCategory,
    fetchArticlesByTag
  }
}
