<script setup lang="ts">
import { UInput } from '@uilo/kit-input';

import { ULabel } from '@uilo/kit-label';

const id = 'demo-name';
</script>

<template>
  <div class="example-column">
    <ULabel :html-for="id" text="名称" label-suffix="：" required />
    <UInput :id="id" placeholder="点击标签会聚焦此输入框" />
  </div>
</template>

<style scoped>
.example-column {
  display: grid;
  gap: var(--uilo-space-2);
  max-width: var(--uilo-size-420);
}
</style>
