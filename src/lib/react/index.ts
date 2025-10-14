/*
 * Minimal React-like runtime implemented to avoid external dependencies.
 * This implementation supports the subset of React APIs used by the Solo Leveling
 * dashboard: function components, hooks (state, reducer, memo, callback, effect),
 * and basic context propagation. Rendering is synchronous and re-renders the
 * entire tree when state changes, which is acceptable for the scale of this demo.
 */

export type ReactNode =
  | VNode
  | string
  | number
  | boolean
  | null
  | undefined
  | ReactNode[];

export type Dispatch<A> = (value: A) => void;

export type SetStateAction<S> = S | ((prev: S) => S);

interface Props {
  children?: ReactNode;
  [key: string]: any;
}

export interface VNode {
  type: string | Component<any> | typeof Fragment | null;
  props: Props;
  key?: string | null;
}

export type Component<P> = (props: P) => ReactNode;

interface HookState {
  deps?: unknown[];
  value?: any;
  cleanup?: (() => void) | null;
}

interface ComponentInstance {
  hooks: HookState[];
  hookIndex: number;
  contexts: Map<Context<any>, any>;
  childContexts?: Map<Context<any>, any>;
  used: boolean;
}

interface Context<T> {
  defaultValue: T;
  Provider: Component<{ value: T; children?: ReactNode }>;
}

const Fragment = Symbol('Fragment');

const instanceMap = new Map<string, ComponentInstance>();
let currentInstance: ComponentInstance | null = null;
let currentPath = '';
let rootVNode: ReactNode = null;
let rootContainer: HTMLElement | null = null;
let renderScheduled = false;
const pendingEffects: Array<() => void> = [];

function createInstance(path: string, parentContexts: Map<Context<any>, any>): ComponentInstance {
  const instance: ComponentInstance = {
    hooks: [],
    hookIndex: 0,
    contexts: parentContexts,
    used: true
  };
  instanceMap.set(path, instance);
  return instance;
}

function getInstance(path: string, parentContexts: Map<Context<any>, any>): ComponentInstance {
  let instance = instanceMap.get(path);
  if (!instance) {
    instance = createInstance(path, parentContexts);
  }
  instance.used = true;
  instance.contexts = parentContexts;
  instance.hookIndex = 0;
  instance.childContexts = undefined;
  return instance;
}

function scheduleRender() {
  if (!rootContainer) {
    return;
  }
  if (renderScheduled) {
    return;
  }
  renderScheduled = true;
  queueMicrotask(() => {
    renderScheduled = false;
    if (rootContainer && rootVNode !== null) {
      performRender(rootVNode, rootContainer);
    }
  });
}

function areDepsEqual(a?: unknown[], b?: unknown[]) {
  if (!a || !b) {
    return false;
  }
  if (a.length !== b.length) {
    return false;
  }
  for (let i = 0; i < a.length; i += 1) {
    if (!Object.is(a[i], b[i])) {
      return false;
    }
  }
  return true;
}

function normalizeChildren(children: ReactNode): ReactNode[] {
  if (Array.isArray(children)) {
    return children.flatMap((child) => normalizeChildren(child));
  }
  return [children];
}

function applyProps(element: HTMLElement, props: Props, childContext: Map<Context<any>, any>, path: string) {
  Object.entries(props).forEach(([key, value]) => {
    if (key === 'children' || key === 'key') {
      return;
    }
    if (key === 'style' && typeof value === 'object' && value) {
      Object.assign(element.style, value);
      return;
    }
    if (key.startsWith('on') && typeof value === 'function') {
      const event = key.slice(2).toLowerCase();
      element.addEventListener(event, value as EventListener);
      return;
    }
    if (value === false || value === null || value === undefined) {
      return;
    }
    element.setAttribute(key === 'className' ? 'class' : key, String(value));
  });

  const childNodes = normalizeChildren(props.children ?? []);
  childNodes.forEach((child, index) => {
    renderNode(child, element, `${path}.${index}`, childContext);
  });
}

function renderComponent(
  vnode: VNode,
  container: HTMLElement,
  path: string,
  parentContexts: Map<Context<any>, any>
) {
  const componentPath = `${path}.c`;
  const instance = getInstance(componentPath, parentContexts);
  currentInstance = instance;
  currentPath = componentPath;
  const props = vnode.props ?? {};
  const children = vnode.props?.children;
  const output = (vnode.type as Component<any>)({ ...props, children });
  const nextContexts = instance.childContexts ?? parentContexts;
  currentInstance = null;
  currentPath = path;
  renderNode(output, container, componentPath, nextContexts);
}

function renderNode(
  node: ReactNode,
  container: HTMLElement,
  path: string,
  contexts: Map<Context<any>, any>
) {
  if (node === null || node === undefined || typeof node === 'boolean') {
    return;
  }

  if (Array.isArray(node)) {
    node.forEach((child, index) => renderNode(child, container, `${path}.${index}`, contexts));
    return;
  }

  if (typeof node === 'string' || typeof node === 'number') {
    container.appendChild(document.createTextNode(String(node)));
    return;
  }

  const vnode = node as VNode;
  if (vnode.type === Fragment || vnode.type === null) {
    const fragmentChildren = normalizeChildren(vnode.props?.children ?? []);
    fragmentChildren.forEach((child, index) => renderNode(child, container, `${path}.${index}`, contexts));
    return;
  }

  if (typeof vnode.type === 'function') {
    renderComponent(vnode, container, path, contexts);
    return;
  }

  const element = document.createElement(vnode.type as string);
  container.appendChild(element);
  const childContext = contexts;
  applyProps(element, vnode.props ?? {}, childContext, path);
}

function cleanupUnusedInstances() {
  for (const [path, instance] of instanceMap.entries()) {
    if (!instance.used) {
      instance.hooks.forEach((hook) => {
        if (hook.cleanup) {
          try {
            hook.cleanup();
          } catch (error) {
            console.error('Cleanup error', error);
          }
        }
      });
      instanceMap.delete(path);
    } else {
      instance.used = false;
    }
  }
}

function runEffects() {
  while (pendingEffects.length > 0) {
    const effect = pendingEffects.shift();
    if (effect) {
      effect();
    }
  }
}

function performRender(vnode: ReactNode, container: HTMLElement) {
  container.innerHTML = '';
  const baseContexts = new Map<Context<any>, any>();
  renderNode(vnode, container, '0', baseContexts);
  runEffects();
  cleanupUnusedInstances();
}

export function render(element: ReactNode, container: HTMLElement) {
  rootVNode = element;
  rootContainer = container;
  performRender(element, container);
}

export function createElement(type: VNode['type'], props: Props | null, ...children: ReactNode[]): VNode {
  const finalProps = props ? { ...props } : {};
  if (children.length > 0) {
    finalProps.children = children.length === 1 ? children[0] : children;
  }
  return {
    type,
    props: finalProps
  };
}

export function useState<S>(initialState: S | (() => S)): [S, Dispatch<SetStateAction<S>>] {
  if (!currentInstance) {
    throw new Error('useState can only be used inside a component');
  }
  const index = currentInstance.hookIndex++;
  if (!(index in currentInstance.hooks)) {
    const value = typeof initialState === 'function' ? (initialState as () => S)() : initialState;
    currentInstance.hooks[index] = { value };
  }
  const hook = currentInstance.hooks[index];
  const setState: Dispatch<SetStateAction<S>> = (next) => {
    const previous = hook.value;
    const value = typeof next === 'function' ? (next as (prev: S) => S)(previous) : next;
    if (!Object.is(value, previous)) {
      hook.value = value;
      scheduleRender();
    }
  };
  return [hook.value as S, setState];
}

export function useReducer<R extends (state: any, action: any) => any, I>(
  reducer: R,
  initialArg: I,
  init?: (arg: I) => ReturnType<R>
): [ReturnType<R>, Dispatch<Parameters<R>[1]>] {
  const initializer = init ? () => init(initialArg) : () => initialArg;
  const [state, setState] = useState<ReturnType<R>>(initializer as any);
  const dispatch: Dispatch<Parameters<R>[1]> = (action) => {
    setState((prev: ReturnType<R>) => reducer(prev, action));
  };
  return [state, dispatch];
}

export function useEffect(effect: () => void | (() => void), deps?: unknown[]) {
  if (!currentInstance) {
    throw new Error('useEffect can only be used inside a component');
  }
  const index = currentInstance.hookIndex++;
  const hook = currentInstance.hooks[index] ?? { value: undefined };
  const hasChanged = !hook.deps || !deps || !areDepsEqual(hook.deps, deps);
  hook.deps = deps;
  currentInstance.hooks[index] = hook;
  if (hasChanged) {
    pendingEffects.push(() => {
      if (hook.cleanup) {
        try {
          hook.cleanup();
        } catch (error) {
          console.error('Effect cleanup error', error);
        }
      }
      const cleanup = effect();
      hook.cleanup = typeof cleanup === 'function' ? cleanup : null;
    });
  }
}

export function useMemo<T>(factory: () => T, deps?: unknown[]): T {
  if (!currentInstance) {
    throw new Error('useMemo can only be used inside a component');
  }
  const index = currentInstance.hookIndex++;
  const hook = currentInstance.hooks[index];
  if (!hook || !deps || !hook.deps || !areDepsEqual(hook.deps, deps)) {
    const value = factory();
    currentInstance.hooks[index] = { value, deps };
    return value;
  }
  return hook.value as T;
}

export function useCallback<T extends (...args: any[]) => any>(callback: T, deps?: unknown[]): T {
  return useMemo(() => callback, deps);
}

export function useContext<T>(context: Context<T>): T {
  if (!currentInstance) {
    return context.defaultValue;
  }
  return currentInstance.contexts.get(context) ?? context.defaultValue;
}

function setContextValue<T>(context: Context<T>, value: T) {
  if (!currentInstance) {
    throw new Error('Context providers must be rendered within components');
  }
  const next = new Map(currentInstance.contexts);
  next.set(context, value);
  currentInstance.childContexts = next;
}

export function createContext<T>(defaultValue: T): Context<T> {
  const context: Context<T> = {
    defaultValue,
    Provider: ({ value, children }) => {
      setContextValue(context, value);
      return children ?? null;
    }
  };
  return context;
}

export function memo<P>(component: Component<P>): Component<P> {
  return component;
}

export { Fragment };

export default {
  createElement,
  Fragment,
  useState,
  useReducer,
  useEffect,
  useMemo,
  useCallback,
  createContext,
  useContext,
  memo,
  render
};
