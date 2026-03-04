/** @type {import('tailwindcss').Config} */
export default {
	content: [
		"./index.html",
		"./src/**/*.{js,ts,jsx,tsx}",
	],
	theme: {
		colors: {
			secondary: {
				50: '#e6e9f0',
				100: '#6696FF',
				200: '#5B86E5',
				300: '#4F76CB',
				400: '#4466B1',
				500: '#385697',
				600: '#2D467D',
				700: '#213663',
				800: '#162649',
				900: '#0A162F',
			},
			primary: {
				50: '#f5cbb6ff',
				100: '#FFA375',
				200: '#FF8F58',
				300: '#FF7C3A',
				400: '#FF681D',
				500: '#FF5500', // base
				600: '#E64D00',
				700: '#CC4400',
				800: '#B33C00',
				900: '#852f04',
			},
			hive: {
				10: '#FF5500',
				20: '#FF6F00',
			},
			transparent: 'transparent',
			current: 'currentColor',
			white: '#ffffff',
			black: '#000000',
		}
	},
	plugins: [
		require('tailwind-scrollbar'),
		require('tailwind-scrollbar-hide'),
	],
}
