const { ProvidePlugin } = require('webpack');
const path = require('path');
const OptimizeCSSAssetsPlugin = require('optimize-css-assets-webpack-plugin');
const resolve = dir => path.resolve(__dirname, dir);

module.exports = () => {
    return {
        module: {
            // 如果一些第三方模块没有AMD/CommonJS规范版本，可以使用 noParse 来标识这个模块，但是webpack不进行转化和解析
            rules: [
                {
                    test: /\.(jsx|js)?$/,
                    // thread-loader：放置在这个 loader 之后的 loader 就会在一个单独的 worker 池中运行
                    use: ['babel-loader?cacheDirectory=true'],
                    // 不使用cache-loader的时候，可以在babel-loader的options中设置cacheDirectory: true
                    include: [path.resolve(__dirname, 'src')],
                    exclude: /node_modules/
                },
	            {
		            test: /\.tsx?$/,
		            include: [path.resolve(__dirname, 'src')],
		            use: ['babel-loader?cacheDirectory=true'],
		            exclude: /node_modules/
	            },
                {
                    test: /\.(le|c)ss$/,
                    use: [
	                    // { loader: 'style-loader' },
	                    {
		                    loader: 'css-loader',
		                    options: {
			                    modules: {
                                    localIdentName: '[hash:base64:4]', // ✅ 哈希 a1b2c
                                    exportOnlyLocals: true // 仅导出类名，不生成样式 
                                },
			                    importLoaders: 1,
			                    url: true, // 启用/禁用 url() 处理
			                    sourceMap: false // 启用/禁用 Sourcemaps
		                    }
	                    },
	                    {
		                    loader: 'postcss-loader',
		                    options: {
			                    postcssOptions: {
				                    // 使用插件
				                    plugins: [
					                    'postcss-import', // 支持@import 引入css
					                    'autoprefixer', // CSS浏览器兼容
					                    'cssnano' // 压缩css
				                    ]
			                    }
		                    }
	                    },
	                    {
		                    loader: 'less-loader',
		                    options: {
			                    sourceMap: true // 启用/禁用 Sourcemaps
		                    }
	                    }
                    ],
	                include: path.resolve(__dirname, './src')
                },
                {
                    // 图片、字体等处理
                    test: /\.(png|jpg|jpeg|gif|webp|svg|eot|ttf|woff|woff2|csv|docx)$/,
                    use: [
						{
							loader: 'url-loader',
							options: {
								limit: 1024,
								esModule: false, // 文件加载器生成使用ES模块语法的JS模块
								name: '[name].[ext]', // 打包出的文件名称
								outputPath: 'assets' // 文件过大时输出到名称为assets的文件夹中
							}
						}
                    ]
                },

                {
                    test: /\.tpl\.html$/,
                    use: [
                        {
                            loader: 'html-loader'
                        }
                    ],
                    include: [path.resolve(__dirname, 'src')],
                    exclude: /node_modules/
                }
            ]
        },

        entry: {
            'index-mobile': './src/page/index/mobile/index.tsx',
			'index-pc': './src/page/index/pc/index.tsx',
            'list-mobile': './src/page/list/mobile/index.tsx',
			'list-pc': './src/page/list/pc/index.tsx',
            'search-result-mobile': './src/page/search-result/mobile/index.tsx',
			'search-result-pc': './src/page/search-result/pc/index.tsx',
            'content-mobile': './src/page/content/mobile/index.tsx',
			'content-pc': './src/page/content/pc/index.tsx',
			error: './src/page/error/index.tsx',
            'privacy-policy': './src/page/privacy-policy/index.tsx',
            'contact-me': './src/page/contact-me/index.tsx',
            'terms-of-use': './src/page/terms-of-use/index.tsx',
            'about-us': './src/page/about-us/index.tsx'
        },
        resolve: {
            alias: {
                '@components': resolve('src/components'),
                '@common': resolve('src/common'),
                '@constants': resolve('src/constants'),
                '@http': resolve('src/common/http'),
                '@assets': resolve('src/assets'),
                '@utils': resolve('src/utils'),
                '@stores': resolve('./src/stores')
            },
            extensions: ['.js', '.jsx', '.ts', '.tsx']
        },
        
        externals: {
            'preact': 'preact',
            'react': 'preact.compat',
            'react-dom': 'preact.compat'
        },

        plugins: [
            new ProvidePlugin({
                h: ['preact', 'h'],
                Fragment: ['preact', 'Fragment']
            }),
			new OptimizeCSSAssetsPlugin({})
        ]
    };
};
