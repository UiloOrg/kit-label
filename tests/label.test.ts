import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import { ULabel } from '../src';

describe('ULabel', () => {
  it('关联控件并标记必填', () => {
    const wrapper = mount(ULabel, { props: { htmlFor: 'name', text: '名称', required: true } });
    expect(wrapper.attributes('for')).toBe('name');
    expect(wrapper.text()).toContain('*');
  });

  it('默认插槽优先', () => {
    const wrapper = mount(ULabel, { props: { text: '忽略' }, slots: { default: '插槽' } });
    expect(wrapper.text()).toContain('插槽');
  });
});
