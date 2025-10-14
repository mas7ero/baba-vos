import { createElement, Fragment, VNode } from './index';

export { Fragment } from './index';

export function jsx(type: VNode['type'], props: any, key?: string | number) {
  const finalProps = key !== undefined ? { ...props, key } : props;
  return createElement(type, finalProps);
}

export function jsxs(type: VNode['type'], props: any, key?: string | number) {
  return jsx(type, props, key);
}

export function jsxDEV(type: VNode['type'], props: any, key?: string | number) {
  return jsx(type, props, key);
}
