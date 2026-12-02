import type { Props as ULabelProps, Slots as ULabelSlots } from './ULabel.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    ULabel?: UiloComponentDefault<ULabelProps, object, ULabelSlots>;
  }
}
