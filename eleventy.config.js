import Image from "@11ty/eleventy-img";
import fs from "fs";
import path from "path";

export default function(eleventyConfig) {
  // Passthrough copy for assets
  eleventyConfig.addPassthroughCopy("src/assets/css");
  eleventyConfig.addPassthroughCopy("src/assets/icons");
  eleventyConfig.addPassthroughCopy("src/assets/js");
  eleventyConfig.addPassthroughCopy("CNAME");

  // Watch CSS files for changes
  eleventyConfig.addWatchTarget("src/assets/css/");

  // Image shortcode for optimized responsive images
  eleventyConfig.addShortcode("image", async function(src, alt, sizes = "(min-width: 768px) 200px, 200px") {
    let metadata = await Image(src, {
      widths: [200, 400, 600],  // 1x, 2x, 3x for 200px display size
      formats: ["webp", "jpeg"],
      outputDir: "./_site/assets/images/",
      urlPath: "/assets/images/"
    });

    let imageAttributes = {
      alt,
      sizes,
      loading: "lazy",
      decoding: "async",
    };

    return Image.generateHTML(metadata, imageAttributes);
  });

  // SVG inline filter for styling with CSS
  eleventyConfig.addFilter("inlineSvg", function(iconName) {
    const svgPath = path.join("src/assets/icons", `${iconName}.svg`);
    try {
      let svg = fs.readFileSync(svgPath, "utf8");
      // Remove XML declaration and fixed dimensions to make it responsive
      svg = svg.replace(/<\?xml[^>]*\?>/g, "");
      svg = svg.replace(/width="[^"]*"/g, "");
      svg = svg.replace(/height="[^"]*"/g, "");
      return svg;
    } catch (error) {
      console.error(`Error loading SVG ${iconName}:`, error);
      return "";
    }
  });

  // Custom filters
  eleventyConfig.addFilter("formatDate", function(date) {
    if (date === "Present") return "Present";
    const d = new Date(date);
    return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  });

  eleventyConfig.addFilter("year", function() {
    return new Date().getFullYear();
  });

  // Nunjucks configuration
  eleventyConfig.setNunjucksEnvironmentOptions({
    throwOnUndefined: true,
    autoescape: true,
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data"
    },
    templateFormats: ["njk", "md", "html"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk"
  };
}
