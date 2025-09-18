<template>
  <ul class="flex justify-between font-semibold border-b pb-2 cursor-pointer">
    <!-- Static column -->
    <li class="w-1/5">Coin</li>

    <!-- Sortable columns -->
    <li
      v-for="column in sortableColumns"
      :key="column.field"
      class="w-1/5"
      @click="$emit('sort', column.field)"
    >
      {{ column.label }}
      <span v-if="sortField === column.field">
        {{ sortOrder === "asc" ? "↑" : "↓" }}
      </span>
    </li>

    <!-- Static column -->
    <li class="w-1/5 hidden md:flex">Price Graph</li>
  </ul>
</template>

<script setup lang="ts">
/**
 * Props from parent component:
 * - sortField: currently sorted column
 * - sortOrder: direction of sorting ("asc" | "desc")
 */
defineProps<{
  sortField: "price" | "change" | "volume" | null;
  sortOrder: "asc" | "desc";
}>();

/**
 * Emit event when a column header is clicked to change sorting.
 */
defineEmits<{
  (e: "sort", field: "price" | "change" | "volume"): void;
}>();

/**
 * Array of sortable columns.
 * Each object defines a field (used for sorting) and label (shown in the UI).
 */
const sortableColumns: {
  field: "price" | "change" | "volume";
  label: string;
}[] = [
  { field: "price", label: "Aud Price" },
  { field: "change", label: "24h Change" },
  { field: "volume", label: "24h Volume" },
];
</script>
