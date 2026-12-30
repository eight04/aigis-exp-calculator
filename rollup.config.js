import svelte from 'rollup-plugin-svelte';
import resolve from 'rollup-plugin-node-resolve';
import css from 'rollup-plugin-css-only';
import livereload from 'rollup-plugin-livereload';
import { terser } from 'rollup-plugin-terser';

const production = !process.env.ROLLUP_WATCH;

export default {
	input: 'src/main.js',
	output: {
		sourcemap: true,
		format: 'iife',
		name: 'app',
		file: 'docs/bundle.js'
	},
	plugins: [
		svelte(),
    css(),

		// If you have external dependencies installed from
		// npm, you'll most likely need these plugins. In
		// some cases you'll need additional configuration —
		// consult the documentation for details:
		// https://github.com/rollup/rollup-plugin-commonjs
		resolve({ browser: true }),
		// cjs({nested: true}),

		// Watch the `public` directory and refresh the
		// browser on changes when not in production
		!production && livereload('docs'),

		// If we're building for production (npm run build
		// instead of npm run dev), minify
		production && terser(),
		metaPlugin()
	],
	watch: {
		clearScreen: false
	}
};

function metaPlugin() {
  return {
    name: 'meta',
    resolveId(source) {
      if (source === 'rollup:meta') {
	return source;
      }
      return null;
    },
    load(id) {
      if (id === 'rollup:meta') {
	return `export const BUILD_DATE = new Date(${Date.now()});`;
      }
      return null;
    }
  };
}
