<template>
  <div class="bg-white rounded-2xl shadow-md p-4 hover:shadow-xl transition">
    <h2 class="text-xl font-bold mb-2">{{ ship.name }}</h2>
    <ul class="text-sm space-y-1">
      <li><strong>Modelo:</strong> {{ ship.model }}</li>
      <li><strong>Fabricante:</strong> {{ ship.manufacturer }}</li>
      <li><strong>Classe:</strong> {{ ship.starship_class }}</li>
      <li><strong>Passageiros:</strong> {{ ship.passengers }}</li>
    </ul>
  </div>
</template>

<script setup>
defineProps({ ship: Object });
</script>
