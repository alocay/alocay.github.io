const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

module.exports = {
    entry: path.join(__dirname, "src"),
    output: {
        path: path.join(__dirname, "docs"),
        filename: "bundle.js",
        publicPath: '/',
        clean: { keep: /(superpowers|404\.html)/ },
    },
    module: {
        rules: [
            {
                test: /\.(js|jsx|ts|tsx)$/,
                exclude: /(node_modules|bower_components|projects)/,
                use: {
                    loader: 'babel-loader',
                    options: { presets: ['@babel/preset-env', '@babel/preset-react', '@babel/preset-typescript'] }
                },
            },
            {
                test: /\.css$/,
                use: [ MiniCssExtractPlugin.loader, 'css-loader' ]
            },
            {
                test: /\.(gif|png|jpe?g|svg|woff2?|pdf)$/i,
                type: 'asset/resource',
                generator: {
                    filename: '[name][ext]',
                },
            }
        ]
    },
    resolve: { extensions: ['*', '.js', '.jsx', '.ts', '.tsx'] },
    plugins: [
        new HtmlWebpackPlugin({
            template: path.join(__dirname, "src/index.html")
        }),
        new HtmlWebpackPlugin({
            template: path.join(__dirname, "src/404.html"),
            filename: "404.html",
            inject: false,
        }),
        new MiniCssExtractPlugin({
            filename: '[name].[contenthash].css',
            chunkFilename: '[id].[contenthash].css',
        }),
    ],
    devServer: {
        static: {
            directory: path.join(__dirname, 'docs'),
        },
        port: 3000,
        historyApiFallback: true
    }
};
