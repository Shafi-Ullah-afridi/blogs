<template>
  <div>
    <!-- Login Screen -->
    <div v-if="!isAuthenticated" class="min-h-[calc(100vh-120px)] flex items-center justify-center">
      <div class="w-full max-w-md">
        <div class="bg-white rounded-2xl border border-border shadow-sm p-8 sm:p-10">
          <div class="text-center mb-8">
            <div class="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <ShieldIcon class="w-8 h-8 text-primary" />
            </div>
            <h1 class="font-serif font-bold text-2xl text-text">Admin Login</h1>
            <p class="text-sm text-muted mt-2">Enter your admin password to continue</p>
          </div>

          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-text mb-1.5">Password</label>
              <div class="relative">
                <LockIcon class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                <input
                  :type="showPass ? 'text' : 'password'"
                  v-model="password"
                  @keyup.enter="login"
                  placeholder="Enter admin password"
                  class="w-full pl-10 pr-10 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-text bg-white text-sm transition-colors"
                />
                <button type="button" @click="showPass = !showPass" class="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-text">
                  <EyeIcon v-if="!showPass" class="w-4 h-4" />
                  <EyeOffIcon v-else class="w-4 h-4" />
                </button>
              </div>
            </div>

            <p v-if="loginError" class="text-red-500 text-sm flex items-center gap-1.5">
              <AlertCircleIcon class="w-4 h-4 shrink-0" /> {{ loginError }}
            </p>

            <button
              @click="login"
              :disabled="loading"
              class="w-full bg-primary hover:bg-primary/90 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              <LoaderIcon v-if="loading" class="w-4 h-4 animate-spin" />
              {{ loading ? 'Verifying...' : 'Login to Dashboard' }}
            </button>
          </div>


        </div>
      </div>
    </div>

    <!-- Dashboard -->
    <div v-else>
      <!-- Stats Row -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div class="bg-white rounded-xl border border-border p-6 shadow-sm">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-muted font-medium">Total Articles</p>
              <p class="text-3xl font-bold text-text mt-1">{{ articles.length }}</p>
            </div>
            <div class="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
              <FileTextIcon class="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>
        <div class="bg-white rounded-xl border border-border p-6 shadow-sm">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-muted font-medium">Categories</p>
              <p class="text-3xl font-bold text-text mt-1">{{ uniqueCategories }}</p>
            </div>
            <div class="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center">
              <TagIcon class="w-6 h-6 text-secondary" />
            </div>
          </div>
        </div>
        <div class="bg-white rounded-xl border border-border p-6 shadow-sm">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-muted font-medium">Latest Article</p>
              <p class="text-sm font-semibold text-text mt-1 line-clamp-2">{{ latestTitle }}</p>
            </div>
            <div class="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
              <CalendarIcon class="w-6 h-6 text-accent" />
            </div>
          </div>
        </div>
      </div>

      <!-- Articles Table -->
      <div class="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
        <div class="flex items-center justify-between px-6 py-5 border-b border-border">
          <h2 class="font-serif font-bold text-xl text-text">All Articles</h2>
          <NuxtLink
            to="/admin/editor"
            class="bg-primary hover:bg-primary/90 text-white text-sm font-medium px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
          >
            <PlusIcon class="w-4 h-4" />
            New Article
          </NuxtLink>
        </div>

        <div v-if="pending" class="px-6 py-12 text-center text-muted animate-pulse">
          Loading articles...
        </div>

        <div v-else-if="articles.length === 0" class="px-6 py-16 text-center">
          <FileTextIcon class="w-12 h-12 text-muted/40 mx-auto mb-4" />
          <h3 class="font-bold text-text mb-2">No articles yet</h3>
          <p class="text-sm text-muted mb-4">Create your first article to get started.</p>
          <NuxtLink to="/admin/editor" class="bg-primary text-white text-sm px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors">
            Create Article
          </NuxtLink>
        </div>

        <div v-else class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="bg-neutral text-left text-xs font-semibold text-muted uppercase tracking-wider">
                <th class="px-6 py-3">Title</th>
                <th class="px-6 py-3 hidden md:table-cell">Category</th>
                <th class="px-6 py-3 hidden sm:table-cell">Date</th>
                <th class="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border">
              <tr v-for="article in articles" :key="article.slug" class="hover:bg-neutral/50 transition-colors">
                <td class="px-6 py-4">
                  <div>
                    <p class="font-medium text-text text-sm line-clamp-1">{{ article.title }}</p>
                    <p class="text-xs text-muted mt-0.5 font-mono">/blog/{{ article.slug }}</p>
                  </div>
                </td>
                <td class="px-6 py-4 hidden md:table-cell">
                  <span class="px-2 py-1 text-xs font-semibold rounded-full bg-primary/10 text-primary">
                    {{ article.category || 'General' }}
                  </span>
                </td>
                <td class="px-6 py-4 hidden sm:table-cell text-sm text-muted">
                  {{ article.date ? new Date(article.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : '—' }}
                </td>
                <td class="px-6 py-4">
                  <div class="flex items-center justify-end gap-2">
                    <NuxtLink
                      :to="`/blog/${article.slug}`"
                      target="_blank"
                      class="p-2 text-muted hover:text-primary hover:bg-primary/10 rounded-lg transition-colors"
                      title="View article"
                    >
                      <ExternalLinkIcon class="w-4 h-4" />
                    </NuxtLink>
                    <NuxtLink
                      :to="`/admin/editor?slug=${article.slug}`"
                      class="p-2 text-muted hover:text-secondary hover:bg-secondary/10 rounded-lg transition-colors"
                      title="Edit article"
                    >
                      <PencilIcon class="w-4 h-4" />
                    </NuxtLink>
                    <button
                      @click="confirmDelete(article.slug, article.title)"
                      class="p-2 text-muted hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete article"
                    >
                      <TrashIcon class="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Delete Confirm Modal -->
    <Teleport to="body">
      <div v-if="deleteTarget" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" @click.self="deleteTarget = null">
        <div class="bg-white rounded-2xl shadow-xl p-8 max-w-sm w-full">
          <div class="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mx-auto mb-4">
            <AlertTriangleIcon class="w-6 h-6 text-red-500" />
          </div>
          <h3 class="font-bold text-lg text-text text-center mb-2">Delete Article?</h3>
          <p class="text-sm text-muted text-center mb-6">
            "<span class="font-medium text-text">{{ deleteTarget.title }}</span>" will be permanently removed from disk.
          </p>
          <div class="flex gap-3">
            <button @click="deleteTarget = null" class="flex-1 border border-border text-text py-2.5 rounded-xl text-sm font-medium hover:bg-neutral transition-colors">
              Cancel
            </button>
            <button @click="deleteArticle" :disabled="deleting" class="flex-1 bg-red-500 hover:bg-red-600 text-white py-2.5 rounded-xl text-sm font-semibold transition-colors disabled:opacity-60">
              {{ deleting ? 'Deleting...' : 'Delete' }}
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import {
  Shield as ShieldIcon,
  Lock as LockIcon,
  Eye as EyeIcon,
  EyeOff as EyeOffIcon,
  AlertCircle as AlertCircleIcon,
  Loader as LoaderIcon,
  FileText as FileTextIcon,
  Tag as TagIcon,
  Calendar as CalendarIcon,
  Plus as PlusIcon,
  ExternalLink as ExternalLinkIcon,
  Pencil as PencilIcon,
  Trash as TrashIcon,
  AlertTriangle as AlertTriangleIcon
} from 'lucide-vue-next'

definePageMeta({ layout: 'admin' })

const isAuthenticated = ref(false)
const password = ref('')
const showPass = ref(false)
const loginError = ref('')
const loading = ref(false)
const pending = ref(false)
const articles = ref<any[]>([])
const deleteTarget = ref<{ slug: string; title: string } | null>(null)
const deleting = ref(false)

const uniqueCategories = computed(() => new Set(articles.value.map(a => a.category).filter(Boolean)).size)
const latestTitle = computed(() => articles.value[0]?.title || '—')

const getToken = () => localStorage.getItem('mg_admin_token') || ''

const login = async () => {
  if (!password.value.trim()) return
  loading.value = true
  loginError.value = ''
  try {
    await $fetch('/api/admin/articles', {
      headers: { Authorization: `Bearer ${password.value}` }
    })
    localStorage.setItem('mg_admin_token', password.value)
    isAuthenticated.value = true
    await loadArticles()
  } catch {
    loginError.value = 'Invalid password. Please try again.'
  } finally {
    loading.value = false
  }
}

const loadArticles = async () => {
  pending.value = true
  try {
    const data = await $fetch<any[]>('/api/admin/articles', {
      headers: { Authorization: `Bearer ${getToken()}` }
    })
    articles.value = data || []
  } catch {
    isAuthenticated.value = false
    localStorage.removeItem('mg_admin_token')
  } finally {
    pending.value = false
  }
}

const confirmDelete = (slug: string, title: string) => {
  deleteTarget.value = { slug, title }
}

const deleteArticle = async () => {
  if (!deleteTarget.value) return
  deleting.value = true
  try {
    await $fetch(`/api/admin/articles/${deleteTarget.value.slug}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${getToken()}` }
    })
    articles.value = articles.value.filter(a => a.slug !== deleteTarget.value!.slug)
    deleteTarget.value = null
  } catch {
    alert('Failed to delete article. Please try again.')
  } finally {
    deleting.value = false
  }
}

onMounted(async () => {
  const token = getToken()
  if (token) {
    password.value = token
    await login()
  }
})
</script>
