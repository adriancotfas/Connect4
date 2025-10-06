module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      // Find the sass-loader rule
      const sassRule = webpackConfig.module.rules
        .find(rule => rule.oneOf)
        ?.oneOf.find(rule => 
          rule.test && 
          rule.test.toString().includes('scss')
        );

      if (sassRule) {
        // Find sass-loader in the use array
        const sassLoaderIndex = sassRule.use.findIndex(
          loader => loader.loader && loader.loader.includes('sass-loader')
        );

        if (sassLoaderIndex !== -1) {
          // Update sass-loader to use modern API
          sassRule.use[sassLoaderIndex] = {
            ...sassRule.use[sassLoaderIndex],
            options: {
              ...sassRule.use[sassLoaderIndex].options,
              api: 'modern',
              sassOptions: {
                ...sassRule.use[sassLoaderIndex].options?.sassOptions,
              },
            },
          };
        }
      }

      return webpackConfig;
    },
  },
};
