<template>
  <div class="min-h-screen bg-gray-100 p-6">
    <div class="max-w-5xl mx-auto">
      <h1 class="text-3xl font-bold text-center mb-6">
        🚀 Star Wars Starships
      </h1>

      <input
        v-model="search"
        type="text"
        placeholder="Buscar nave..."
        class="w-full p-3 rounded-lg border shadow-sm mb-6"
      />

      <div v-if="loading" class="text-center">Carregando...</div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StarshipCard
          v-for="ship in filteredStarships"
          :key="ship.name"
          :ship="ship"
        />
      </div>

      <Pagination
        :page="page"
        :hasNext="!!data?.next"
        :hasPrev="!!data?.previous"
        @next="nextPage"
        @prev="prevPage"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watchEffect } from "vue";
import StarshipCard from "~/components/StarshipCard.vue";
import Pagination from "~/components/Pagination.vue";

const page = ref(1);
const search = ref("");
const data = ref(null);
const loading = ref(false);

const fetchData = async () => {
  loading.value = true;
  const res = await fetch(
    `https://swapi.dev/api/starships/?page=${page.value}`
  );
  data.value = await res.json();
  loading.value = false;
};

watchEffect(fetchData);

const filteredStarships = computed(
  () =>
    data.value?.results.filter((ship) =>
      ship.name.toLowerCase().includes(search.value.toLowerCase())
    ) || []
);

const nextPage = () => {
  if (data.value?.next) page.value++;
};
const prevPage = () => {
  if (data.value?.previous) page.value--;
};
</script>
