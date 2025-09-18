<template>
    <button
      :class="['ui-button', variant === 'buy' ? 'ui-button--buy' : 'ui-button--sell']"
    >
      {{ variant === 'buy' ? 'Buy' : 'Sell' }}
    </button>
  </template>
  
  <script setup lang="ts">
  /**
   * Reusable Buy/Sell Button
   * Props:
   * - variant: 'buy' or 'sell' (determines text and color)
   */
  defineProps<{
    variant: 'buy' | 'sell';
  }>();
  </script>
  
  <style scoped>
  .ui-button {
    padding: 0.25rem 0.75rem;
    border-radius: 0.375rem;
    font-weight: 500;
    cursor: pointer;
    transition: background 0.2s;
    border: none;
  }
  
  /* Buy button */
  .ui-button--buy {
    background-color: #22c55e; /* green-500 */
    color: white;
  }
  .ui-button--buy:hover {
    background-color: #16a34a; /* green-600 */
  }
  
  /* Sell button */
  .ui-button--sell {
    background-color: #ef4444; /* red-500 */
    color: white;
  }
  .ui-button--sell:hover {
    background-color: #dc2626; /* red-600 */
  }
  </style>
  