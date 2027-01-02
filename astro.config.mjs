import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
	site: "https://yapbay.com",
	// Astro 7 defaults to "jsx", which drops spaces between inline elements.
	compressHTML: true,
	image: {
		domains: ["unsplash.com", "images.unsplash.com"],
	},
	vite: { plugins: [tailwindcss()] },
	integrations: [mdx(), icon(), sitemap()],
});
