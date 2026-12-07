<script setup lang="ts">
import { UInput } from '@uilo/kit-input';

import { ULabel } from '@uilo/kit-label';

const id = 'demo-name';
</script>

<template>
  <div class="example-column">
    <ULabel :html-for="id" text="Name" label-suffix=":" required />
    <UInput :id="id" placeholder="Clicking the label focuses this input" />
  </div>
</template>

<style scoped>
.example-column {
  display: grid;
  gap: var(--uilo-space-2);
  max-width: var(--uilo-size-420);
}
</style>
