<template>
  <div class="w-full h-12">
    <Line :data="chartData" :options="chartOptions" />
  </div>
</template>

<script setup lang="ts">
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Filler,
} from "chart.js";
import { Line } from "vue-chartjs";
import { computed } from "vue";

ChartJS.register(
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Filler
);

interface Props {
  prices: string[];
}

const props = defineProps<Props>();

const values = computed(() => props.prices.map((p) => Number(p)));

//  жёлтый цвет
const chartColor = "#facc15";

const chartData = computed(() => ({
  labels: values.value.map((_, i) => i + 1),
  datasets: [
    {
      data: values.value,
      borderColor: chartColor,
      borderWidth: 1.5,
      fill: true,
      backgroundColor: (ctx: any) => {
        const gradient = ctx.chart.ctx.createLinearGradient(0, 0, 0, 40);
        gradient.addColorStop(0, chartColor + "55"); // сверху полупрозрачный
        gradient.addColorStop(1, chartColor + "00"); // снизу прозрачный
        return gradient;
      },
      tension: 0.3,
      pointRadius: 0,
    },
  ],
}));

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: { enabled: false },
  },
  scales: {
    x: { display: false },
    y: { display: false },
  },
};
</script>
