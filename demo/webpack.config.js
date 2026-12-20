import path from "node:path";
import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import HtmlWebpackPlugin from "html-webpack-plugin";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import webpack from "webpack";
import { SubresourceIntegrityPlugin } from "webpack-subresource-integrity";

const demoRoot = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = path.resolve(demoRoot, "..");

const PROD_CSP =
  "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'none'; base-uri 'none'; form-action 'none'";
const DEV_CSP =
  "default-src 'self' 'unsafe-eval' ws: wss: http: https: data: blob:";

class ChecksumPlugin {
  apply(compiler) {
    compiler.hooks.afterEmit.tap("ChecksumPlugin", (compilation) => {
      const dir = compilation.outputOptions.path;
      const sums = [];
      const sri = {};
      for (const asset of compilation.getAssets()) {
        const file = path.join(dir, asset.name);
        let bytes;
        try {
          bytes = compiler.outputFileSystem.readFileSync(file);
        } catch {
          continue;
        }
        const sha256 = createHash("sha256").update(bytes).digest("hex");
        const sha384 = createHash("sha384").update(bytes).digest("base64");
        sums.push(`${sha256}  ${asset.name}`);
        sri[asset.name] = `sha384-${sha384}`;
      }
      sums.sort();
      writeFileSync(path.join(dir, "SHA256SUMS"), `${sums.join("\n")}\n`);
      writeFileSync(path.join(dir, "sri.json"), `${JSON.stringify(sri, null, 2)}\n`);
      writeFileSync(path.join(dir, ".nojekyll"), "");
    });
  }
}

export default (_env, argv) => {
  const prod = argv.mode === "production";
  const publicPath = process.env.PUBLIC_PATH || (prod ? "/grumpy-react/" : "/");
  return {
    mode: prod ? "production" : "development",
    entry: path.join(demoRoot, "src/main.jsx"),
    output: {
      path: path.join(demoRoot, "dist"),
      filename: "assets/[name].[contenthash].js",
      chunkFilename: "assets/[name].[contenthash].js",
      publicPath,
      clean: true,
      crossOriginLoading: "anonymous",
    },
    resolve: {
      extensions: [".js", ".jsx"],
      modules: [path.join(demoRoot, "node_modules"), "node_modules"],
      alias: {
        "grumpy-react/ui": path.join(pkgRoot, "src/ui.js"),
        "grumpy-react": path.join(pkgRoot, "src/index.js"),
      },
    },
    module: {
      rules: [
        {
          test: /\.jsx?$/,
          include: [path.join(demoRoot, "src"), path.join(pkgRoot, "src")],
          use: {
            loader: "babel-loader",
            options: {
              presets: [
                ["@babel/preset-env", { modules: false }],
                ["@babel/preset-react", { runtime: "automatic" }],
              ],
            },
          },
        },
        {
          test: /\.css$/,
          use: [MiniCssExtractPlugin.loader, "css-loader", "postcss-loader"],
        },
      ],
    },
    plugins: [
      new webpack.DefinePlugin({
        "process.env.NODE_ENV": JSON.stringify(prod ? "production" : "development"),
      }),
      new MiniCssExtractPlugin({
        filename: "assets/[name].[contenthash].css",
      }),
      new SubresourceIntegrityPlugin({
        hashFuncNames: ["sha384"],
      }),
      new HtmlWebpackPlugin({
        template: path.join(demoRoot, "index.html"),
        scriptLoading: "defer",
        cspContent: prod ? PROD_CSP : DEV_CSP,
        minify: false,
      }),
      new ChecksumPlugin(),
    ],
    devServer: {
      port: 5174,
      historyApiFallback: true,
    },
  };
};
