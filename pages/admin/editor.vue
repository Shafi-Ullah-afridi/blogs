<template>
  <div>
    <!-- Page Header -->
    <div class="flex items-center justify-between mb-8">
      <div>
        <h1 class="font-serif font-bold text-2xl text-text">
          {{ isEditing ? 'Edit Article' : 'Create New Article' }}
        </h1>
        <p class="text-sm text-muted mt-1">
          {{ isEditing ? `Editing: /blog/${slugParam}` : 'Write your article below and click Save.' }}
        </p>
      </div>
      <NuxtLink to="/admin" class="flex items-center gap-2 text-sm text-muted hover:text-primary border border-border px-3 py-2 rounded-lg hover:bg-neutral transition-colors">
        <ArrowLeftIcon class="w-4 h-4" />
        Back
      </NuxtLink>
    </div>

    <div v-if="fetchError" class="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-6 flex items-center gap-2">
      <AlertCircleIcon class="w-5 h-5 shrink-0" />
      {{ fetchError }}
    </div>

    <form @submit.prevent="saveArticle" class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Main Content Panel -->
      <div class="lg:col-span-2 space-y-6">
        <!-- Title -->
        <div class="bg-white rounded-2xl border border-border shadow-sm p-6">
          <label class="block text-sm font-semibold text-text mb-2">Title <span class="text-red-500">*</span></label>
          <input
            type="text"
            v-model="form.title"
            @input="autoSlug"
            placeholder="Enter a compelling article title..."
            required
            class="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-text text-lg font-medium transition-colors"
          />
        </div>

        <!-- Description -->
        <div class="bg-white rounded-2xl border border-border shadow-sm p-6">
          <label class="block text-sm font-semibold text-text mb-2">Description / Excerpt</label>
          <textarea
            v-model="form.description"
            rows="3"
            placeholder="Short description for SEO and article cards..."
            class="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-text text-sm resize-none transition-colors"
          ></textarea>
          <p class="text-xs text-muted mt-1.5">{{ form.description.length }}/160 characters recommended</p>
        </div>

        <!-- Content -->
        <div class="bg-white rounded-2xl border border-border shadow-sm p-6">
          <div class="flex items-center justify-between mb-3">
            <label class="text-sm font-semibold text-text">Content (Markdown) <span class="text-red-500">*</span></label>
            <div class="flex items-center gap-2">
              <button
                type="button"
                @click="activeTab = 'write'"
                :class="['text-xs px-3 py-1 rounded-lg font-medium transition-colors', activeTab === 'write' ? 'bg-primary text-white' : 'text-muted hover:text-text border border-border']"
              >
                ✏️ Write
              </button>
              <button
                type="button"
                @click="activeTab = 'preview'"
                :class="['text-xs px-3 py-1 rounded-lg font-medium transition-colors', activeTab === 'preview' ? 'bg-primary text-white' : 'text-muted hover:text-text border border-border']"
              >
                👁️ Preview
              </button>
            </div>
          </div>
          <div v-if="activeTab === 'write'">
            <!-- Markdown toolbar -->
            <div class="flex flex-wrap gap-1 mb-2 p-2 bg-neutral rounded-lg border border-border">
              <button type="button" @click="insertMarkdown('**', '**')" class="px-2 py-1 text-xs font-bold text-text hover:bg-white rounded border border-border/0 hover:border-border transition-colors" title="Bold">B</button>
              <button type="button" @click="insertMarkdown('*', '*')" class="px-2 py-1 text-xs italic text-text hover:bg-white rounded border border-border/0 hover:border-border transition-colors" title="Italic">I</button>
              <button type="button" @click="insertMarkdown('\n## ', '')" class="px-2 py-1 text-xs text-text hover:bg-white rounded border border-border/0 hover:border-border transition-colors" title="Heading 2">H2</button>
              <button type="button" @click="insertMarkdown('\n### ', '')" class="px-2 py-1 text-xs text-text hover:bg-white rounded border border-border/0 hover:border-border transition-colors" title="Heading 3">H3</button>
              <span class="w-px bg-border mx-1"></span>
              <button type="button" @click="insertMarkdown('\n- ', '')" class="px-2 py-1 text-xs text-text hover:bg-white rounded border border-border/0 hover:border-border transition-colors" title="Bullet List">• List</button>
              <button type="button" @click="insertMarkdown('\n> ', '')" class="px-2 py-1 text-xs text-text hover:bg-white rounded border border-border/0 hover:border-border transition-colors" title="Quote">❝ Quote</button>
              <button type="button" @click="insertMarkdown('`', '`')" class="px-2 py-1 text-xs font-mono text-text hover:bg-white rounded border border-border/0 hover:border-border transition-colors" title="Inline code">Code</button>
              <button type="button" @click="insertMarkdown('\n```\n', '\n```')" class="px-2 py-1 text-xs font-mono text-text hover:bg-white rounded border border-border/0 hover:border-border transition-colors" title="Code block">```</button>
              <span class="w-px bg-border mx-1"></span>
              <button type="button" @click="insertMarkdown('[', '](url)')" class="px-2 py-1 text-xs text-text hover:bg-white rounded border border-border/0 hover:border-border transition-colors" title="Link">🔗 Link</button>
            </div>
            <textarea
              ref="contentRef"
              v-model="form.content"
              rows="20"
              required
              placeholder="Start writing your article in Markdown format...

## Introduction

Write a compelling introduction here...

## Main Points

- Point one
- Point two

## Conclusion

Wrap up your article here."
              class="w-full px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-text text-sm font-mono resize-none transition-colors leading-relaxed"
            ></textarea>
          </div>
          <div v-else class="min-h-[400px] border border-border rounded-xl p-6 prose prose-sm max-w-none" v-html="markdownPreview"></div>
          <p class="text-xs text-muted mt-2">{{ form.content.length }} characters • Markdown supported</p>
        </div>
      </div>

      <!-- Sidebar Panel -->
      <div class="space-y-6">
        <!-- Publish -->
        <div class="bg-white rounded-2xl border border-border shadow-sm p-6">
          <h3 class="text-sm font-semibold text-text mb-4 flex items-center gap-2">
            <SendIcon class="w-4 h-4 text-primary" />
            Publish
          </h3>
          <div v-if="saveSuccess" class="bg-green-50 border border-green-200 text-green-700 text-sm p-3 rounded-xl mb-4 flex items-center gap-2">
            <CheckCircleIcon class="w-4 h-4 shrink-0" />
            Article saved successfully!
          </div>
          <div v-if="saveError" class="bg-red-50 border border-red-200 text-red-700 text-sm p-3 rounded-xl mb-4">
            {{ saveError }}
          </div>
          <button
            type="submit"
            :disabled="saving"
            class="w-full bg-primary hover:bg-primary/90 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            <LoaderIcon v-if="saving" class="w-4 h-4 animate-spin" />
            <SaveIcon v-else class="w-4 h-4" />
            {{ saving ? 'Saving...' : (isEditing ? 'Update Article' : 'Publish Article') }}
          </button>
          <NuxtLink
            v-if="isEditing"
            :to="`/blog/${slugParam}`"
            target="_blank"
            class="w-full mt-3 border border-border text-text text-sm font-medium py-2.5 rounded-xl flex items-center justify-center gap-2 hover:bg-neutral transition-colors"
          >
            <ExternalLinkIcon class="w-4 h-4" />
            View Article
          </NuxtLink>
        </div>

        <!-- Slug -->
        <div class="bg-white rounded-2xl border border-border shadow-sm p-6">
          <label class="block text-sm font-semibold text-text mb-2">
            URL Slug <span class="text-red-500">*</span>
          </label>
          <div class="flex items-center gap-2">
            <span class="text-xs text-muted shrink-0">/blog/</span>
            <input
              type="text"
              v-model="form.slug"
              :disabled="isEditing"
              required
              placeholder="article-url-slug"
              class="flex-1 px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-text text-xs font-mono transition-colors disabled:bg-neutral disabled:text-muted"
            />
          </div>
          <p v-if="isEditing" class="text-xs text-muted mt-1.5">Slug cannot be changed after creation.</p>
        </div>

        <!-- Meta -->
        <div class="bg-white rounded-2xl border border-border shadow-sm p-6">
          <h3 class="text-sm font-semibold text-text mb-4 flex items-center gap-2">
            <SettingsIcon class="w-4 h-4 text-primary" />
            Article Details
          </h3>
          <div class="space-y-4">
            <div>
              <label class="block text-xs font-semibold text-muted uppercase tracking-wide mb-1.5">Author</label>
              <input type="text" v-model="form.author" placeholder="e.g. Dr. Jane Smith" class="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:border-primary transition-colors" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-muted uppercase tracking-wide mb-1.5">Category</label>
              <select v-model="form.category" class="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:border-primary bg-white transition-colors">
                <option value="">Select category</option>
                <option>Medical Exams</option>
                <option>Careers</option>
                <option>Finance</option>
                <option>General</option>
                <option>Residency</option>
                <option>Telemedicine</option>
                <option>Wellness</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-semibold text-muted uppercase tracking-wide mb-1.5">Tags</label>
              <input type="text" v-model="form.tags" placeholder="usmle, residency, doctor salary" class="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:border-primary transition-colors" />
              <p class="text-xs text-muted mt-1">Comma-separated &mdash; will be auto-normalized to slug format</p>
              <!-- Live normalized preview -->
              <div v-if="normalizedTagsPreview.length > 0" class="mt-2 flex flex-wrap gap-1.5">
                <span
                  v-for="tag in normalizedTagsPreview"
                  :key="tag"
                  class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-primary/10 text-primary border border-primary/20"
                >
                  #{{ tag }}
                </span>
              </div>
            </div>
            <div>
              <label class="block text-xs font-semibold text-muted uppercase tracking-wide mb-1.5">Date</label>
              <input type="date" v-model="form.date" class="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:border-primary transition-colors" />
            </div>
            <div>
              <label class="block text-xs font-semibold text-muted uppercase tracking-wide mb-1.5">Related Articles (Slugs)</label>
              <input type="text" v-model="form.relatedSlugs" placeholder="article-slug-1, article-slug-2" class="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:border-primary transition-colors" />
              <p class="text-xs text-muted mt-1">Comma-separated slugs for manual related links.</p>
            </div>
            <div>
              <label class="block text-xs font-semibold text-muted uppercase tracking-wide mb-1.5">Read Time</label>
              <input type="text" v-model="form.readTime" placeholder="5 min read" class="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:border-primary transition-colors" />
            </div>
          </div>
        </div>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  ArrowLeft as ArrowLeftIcon,
  AlertCircle as AlertCircleIcon,
  Send as SendIcon,
  CheckCircle as CheckCircleIcon,
  Loader as LoaderIcon,
  Save as SaveIcon,
  ExternalLink as ExternalLinkIcon,
  Settings as SettingsIcon
} from 'lucide-vue-next'

definePageMeta({ layout: 'admin' })

const route = useRoute()
const router = useRouter()

const slugParam = computed(() => route.query.slug as string || '')
const isEditing = computed(() => !!slugParam.value)

const activeTab = ref<'write' | 'preview'>('write')
const contentRef = ref<HTMLTextAreaElement | null>(null)
const saving = ref(false)
const saveSuccess = ref(false)

// Live preview of normalized tags
const normalizedTagsPreview = computed(() =>
  form.value.tags
    .split(',')
    .map((t: string) => t.trim().toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '').replace(/-+/g, '-').replace(/^-|-$/g, ''))
    .filter(Boolean)
)
const saveError = ref('')
const fetchError = ref('')

const today = new Date().toISOString().split('T')[0]

const form = ref({
  title: '',
  slug: '',
  description: '',
  content: '',
  author: '',
  category: '',
  tags: '',
  relatedSlugs: '',
  date: today,
  readTime: '5 min read'
})

// Auto-generate slug from title (create mode only)
const autoSlug = () => {
  if (isEditing.value) return
  form.value.slug = form.value.title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

// Simple markdown to HTML preview
const markdownPreview = computed(() => {
  if (!form.value.content) return '<p class="text-muted text-sm italic">Nothing to preview yet...</p>'
  return form.value.content
    .replace(/^### (.+)$/gm, '<h3 class="font-bold text-lg mt-4 mb-2">$1</h3>')
    .replace(/^## (.+)$/gm, '<h2 class="font-bold text-xl mt-6 mb-3">$1</h2>')
    .replace(/^# (.+)$/gm, '<h1 class="font-bold text-2xl mt-6 mb-3">$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code class="bg-neutral px-1 rounded font-mono text-xs">$1</code>')
    .replace(/^> (.+)$/gm, '<blockquote class="border-l-4 border-primary pl-4 italic text-muted my-2">$1</blockquote>')
    .replace(/^- (.+)$/gm, '<li class="ml-4 list-disc">$1</li>')
    .replace(/\n\n/g, '</p><p class="mb-3">')
    .replace(/^(?!<)(.+)$/gm, (m) => m.startsWith('<') ? m : `<p class="mb-3">${m}</p>`)
})

// Insert markdown at cursor
const insertMarkdown = (before: string, after: string) => {
  const el = contentRef.value
  if (!el) {
    form.value.content += before + after
    return
  }
  const start = el.selectionStart
  const end = el.selectionEnd
  const selected = form.value.content.slice(start, end)
  form.value.content = form.value.content.slice(0, start) + before + selected + after + form.value.content.slice(end)
  nextTick(() => {
    el.focus()
    el.setSelectionRange(start + before.length, start + before.length + selected.length)
  })
}

const getToken = () => localStorage.getItem('mg_admin_token') || ''

const saveArticle = async () => {
  saving.value = true
  saveSuccess.value = false
  saveError.value = ''

  const tagsArray = form.value.tags
    .split(',')
    .map((t: string) => t.trim().toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '').replace(/-+/g, '-').replace(/^-|-$/g, ''))
    .filter(Boolean)

  const relatedSlugsArray = form.value.relatedSlugs
    .split(',')
    .map((t: string) => t.trim().toLowerCase().replace(/[^a-z0-9-]/g, ''))
    .filter(Boolean)

  const payload = {
    title: form.value.title,
    description: form.value.description,
    content: form.value.content,
    author: form.value.author,
    category: form.value.category,
    tags: tagsArray,
    relatedSlugs: relatedSlugsArray,
    date: form.value.date,
    readTime: form.value.readTime,
    slug: form.value.slug
  }

  try {
    if (isEditing.value) {
      await $fetch(`/api/admin/articles/${slugParam.value}`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${getToken()}` },
        body: payload
      })
    } else {
      await $fetch('/api/admin/articles', {
        method: 'POST',
        headers: { Authorization: `Bearer ${getToken()}` },
        body: payload
      })
    }
    saveSuccess.value = true
    if (!isEditing.value) {
      setTimeout(() => router.push('/admin'), 1500)
    }
  } catch (err: any) {
    saveError.value = err?.data?.message || 'Failed to save article. Check for duplicate slug.'
  } finally {
    saving.value = false
  }
}

onMounted(async () => {
  const token = getToken()
  if (!token) {
    router.push('/admin')
    return
  }

  if (isEditing.value) {
    try {
      const data = await $fetch<any>(`/api/admin/articles/${slugParam.value}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      form.value = {
        title: data.title || '',
        slug: data.slug || slugParam.value,
        description: data.description || '',
        content: data.content || '',
        author: data.author || '',
        category: data.category || '',
        tags: Array.isArray(data.tags) ? data.tags.join(', ') : (data.tags || ''),
        relatedSlugs: Array.isArray(data.relatedSlugs) ? data.relatedSlugs.join(', ') : (data.relatedSlugs || ''),
        date: data.date || today,
        readTime: data.readTime || '5 min read'
      }
    } catch {
      fetchError.value = 'Could not load article. It may not exist or you may need to log in again.'
    }
  }
})
</script>
