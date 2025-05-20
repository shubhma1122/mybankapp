const path = require("path");
const webpack = require("webpack");

module.exports = {
  // entry: "./dist/index.js",
  entry: "./app/index.js",
  target: "web",
  output: {
    filename: "bundle.js",
    path: path.resolve(__dirname, "dist"),
    sourceMapFilename: "bundle.js.map",
    library: {
      type: "module",
    },
  },
  experiments: {
    outputModule: true,
  },
  resolve: {
    fallback: {
      os: require.resolve("os-browserify/browser"),
      process: require.resolve("process/browser"),
      stream: require.resolve("stream-browserify"),
      path: require.resolve("path-browserify"),
      http: require.resolve("stream-http"),
      https: require.resolve("https-browserify"),
      zlib: require.resolve("browserify-zlib"),
      util: require.resolve("util/"),
      url: require.resolve("url/"),
      crypto: require.resolve("crypto-browserify"),
      // The following cannot be polyfilled:
      dns: false,
      tls: false,
      net: false,
      fs: false,
      http2: false,
    },
  },
  devtool: "source-map",
  mode: "production",
  plugins: [
    new webpack.ProvidePlugin({
      process: "process/browser",
      Buffer: ["buffer", "Buffer"],
    }),
  ],
};
