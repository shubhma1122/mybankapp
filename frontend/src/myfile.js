const fs = require("fs");
const path = require("path");
const { SourceMapConsumer } = require("source-map");

// File paths for the minified file and the source map
const minifiedFilePath = "./bundle.min.js";
const sourceMapFilePath = "./bundle.min.js.map";

// Load the source map
const sourceMap = JSON.parse(fs.readFileSync(sourceMapFilePath, "utf8"));

// Function to write out original source files
function writeOriginalSourceFiles(consumer) {
  // For each source file in the source map
  consumer.sources.forEach((source) => {
    const originalSource = consumer.sourceContentFor(source);
    if (originalSource) {
      const outputPath = path.resolve(__dirname, "output", source);
      // Ensure directory exists
      fs.mkdirSync(path.dirname(outputPath), { recursive: true });
      // Write the original source file
      fs.writeFileSync(outputPath, originalSource, "utf8");
      console.log(`Extracted: ${outputPath}`);
    }
  });
}

// Use the source map consumer to extract files
SourceMapConsumer.with(sourceMap, null, (consumer) => {
  writeOriginalSourceFiles(consumer);
});
