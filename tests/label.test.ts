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

describe('ULabel advanced', () => {
  it('支持后缀、自定义必填标记与 id', () => {
    const wrapper = mount(ULabel, {
      props: {
        text: '名称',
        labelSuffix: '：',
        required: true,
        requiredMark: '必填',
        id: 'name-label',
      },
    });
    expect(wrapper.attributes('id')).toBe('name-label');
    expect(wrapper.text()).toContain('名称：');
    expect(wrapper.find('.u-label__required').text()).toBe('必填');
  });

  it('禁用外观与尺寸类', () => {
    const wrapper = mount(ULabel, { props: { text: '名称', size: 'lg', disabled: true } });
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['u-label--lg', 'is-disabled']));
    expect(wrapper.attributes('for')).toBeUndefined();
  });

  it('无效状态添加语义类', () => {
    const wrapper = mount(ULabel, { props: { text: '名称', invalid: true } });
    expect(wrapper.classes()).toContain('is-invalid');
  });
});
