<script setup lang="ts">
import { useComponentSize } from '@uilo/kit-config';

import type { Props, Slots } from './label.types';

const props = withDefaults(defineProps<Props>(), {
  text: '',
  required: false,
});
const size = useComponentSize(props, ['sm', 'md', 'lg']);
defineSlots<Slots>();
</script>

<template>
  <label class="u-label" :class="`u-label--${size}`" :for="htmlFor">
    <slot>{{ text }}</slot>
    <span v-if="required" class="u-label__required" aria-hidden="true">*</span>
  </label>
</template>

<style scoped>
.u-label {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-1);
  color: var(--uilo-color-text-primary);
  font-weight: var(--uilo-font-weight-medium);
}

.u-label--sm {
  font-size: var(--uilo-font-size-12);
}

.u-label--md {
  font-size: var(--uilo-font-size-13);
}

.u-label--lg {
  font-size: var(--uilo-font-size-14);
}

.u-label__required {
  color: var(--uilo-color-state-danger);
}
</style>
