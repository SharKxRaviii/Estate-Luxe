// import tailwindAnimate from "tailwindcss-animate";

// export default {
//     darkMode: ["class"],
//     content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
//   theme: {
//   	extend: {
//   		colors: {
//   			brand: {
//   				primary: '#4F46E5',
//   				secondary: '#06B6D4',
//   				accent: '#F59E0B'
//   			},
//   			background: 'hsl(var(--background))',
//   			foreground: 'hsl(var(--foreground))',
//   			card: {
//   				DEFAULT: 'hsl(var(--card))',
//   				foreground: 'hsl(var(--card-foreground))'
//   			},
//   			popover: {
//   				DEFAULT: 'hsl(var(--popover))',
//   				foreground: 'hsl(var(--popover-foreground))'
//   			},
//   			primary: {
//   				DEFAULT: 'hsl(var(--primary))',
//   				foreground: 'hsl(var(--primary-foreground))'
//   			},
//   			secondary: {
//   				DEFAULT: 'hsl(var(--secondary))',
//   				foreground: 'hsl(var(--secondary-foreground))'
//   			},
//   			muted: {
//   				DEFAULT: 'hsl(var(--muted))',
//   				foreground: 'hsl(var(--muted-foreground))'
//   			},
//   			accent: {
//   				DEFAULT: 'hsl(var(--accent))',
//   				foreground: 'hsl(var(--accent-foreground))'
//   			},
//   			destructive: {
//   				DEFAULT: 'hsl(var(--destructive))',
//   				foreground: 'hsl(var(--destructive-foreground))'
//   			},
//   			border: 'hsl(var(--border))',
//   			input: 'hsl(var(--input))',
//   			ring: 'hsl(var(--ring))',
//   			chart: {
//   				'1': 'hsl(var(--chart-1))',
//   				'2': 'hsl(var(--chart-2))',
//   				'3': 'hsl(var(--chart-3))',
//   				'4': 'hsl(var(--chart-4))',
//   				'5': 'hsl(var(--chart-5))'
//   			}
//   		},
//   		fontFamily: {
//   			inter: [
//   				'Inter',
//   				'sans-serif'
//   			]
//   		},
//   		borderRadius: {
//   			lg: 'var(--radius)',
//   			md: 'calc(var(--radius) - 2px)',
//   			sm: 'calc(var(--radius) - 4px)'
//   		}
//   	}
//   },
//   plugins: [tailwindAnimate],
// };
// /** @type {import('tailwindcss').Config} */
import tailwindAnimate from "tailwindcss-animate";
export default {
    darkMode: ["class"],
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
      extend: {
        borderColor: {
        border: "hsl(var(--border))",
      },
      backgroundColor: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
      },
      textColor: {
        foreground: "hsl(var(--foreground))",
      },
        fontFamily: {
          serif: ['"Playfair Display"', 'serif'],
          sans: ['"Inter"', 'sans-serif'],
        },
        colors: {
          brand: {
            // Deep Navy - The foundation of trust
            dark: '#0B1120', 
            primary: '#0f172a',
            // Muted Gold - The touch of luxury
            accent: '#cca43b', 
            accentLight: '#FFBF00',
            // Warm Greys/Whites
            cream: '#f8fafc',
            muted: '#64748b',
          },
        },
        backgroundImage: {
          'luxury-pattern': "url('https://www.transparenttextures.com/patterns/cubes.png')",
        }
      }
    },
    plugins: [tailwindAnimate],
  };