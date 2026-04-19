<template>
  <div class="w-full flex justify-center bg-transparent my-4">
    <!-- Real AdSense ins tag -->
    <!-- Once you have your AdSense approved, replace data-ad-client and data-ad-slot here -->
    <ins
      class="adsbygoogle"
      style="display:block"
      :data-ad-client="adClient"
      :data-ad-slot="adSlot"
      :data-ad-format="adFormat"
      :data-full-width-responsive="fullWidthResponsive ? 'true' : 'false'"
    ></ins>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'

const props = withDefaults(defineProps<{
  adClient?: string
  adSlot?: string
  adFormat?: 'auto' | 'horizontal' | 'rectangle'
  fullWidthResponsive?: boolean
}>(), {
  adClient: '',
  adSlot: '',
  adFormat: 'auto',
  fullWidthResponsive: true
})

const insRef = ref<HTMLElement | null>(null)

const adClient = computed(() => props.adClient && props.adClient.trim() !== '' ? props.adClient : 'ca-pub-XXXXXXXXXXXXXXXX')
const adSlot = computed(() => props.adSlot && props.adSlot.trim() !== '' ? props.adSlot : 'XXXXXXXXXX')

onMounted(() => {
  // Push the ad configuration to the adsbygoogle array
  try {
    ;(window as any).adsbygoogle = (window as any).adsbygoogle || []
    ;(window as any).adsbygoogle.push({})
  } catch (e) {
    console.error('AdSense Error:', e)
  }
})
</script>

<style scoped>
.adsbygoogle {
  min-height: 90px;
}
</style>
