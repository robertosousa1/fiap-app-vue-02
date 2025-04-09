<template>
  <div class="flex justify-center gap-4 mt-8">
    <button
      @click="$emit('prev')"
      :disabled="!hasPrev"
      class="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
    >
      ⬅ Anterior
    </button>
    <button
      @click="$emit('next')"
      :disabled="!hasNext"
      class="px-4 py-2 rounded-lg bg-gray-800 text-white hover:bg-gray-700 disabled:opacity-50"
    >
      Próximo ➡
    </button>
  </div>
</template>

<script setup>
defineProps({
  hasNext: Boolean,
  hasPrev: Boolean,
  page: Number,
});
</script>
