// `vp check` type-checks with TypeScript 7 without content mappers, so
// it cannot resolve .svelte imports. svelte-check still reads the real
// component types.
declare module '*.svelte' {
	import type { Component } from 'svelte';
	const component: Component<any>;
	export default component;
}
