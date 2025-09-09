// babel.config.js
module.exports = api => {
  const isTest = api.env('test'); // true when running Jest

  return {
    presets: [
      [
        "@babel/preset-env",
        {
          targets: isTest ? { node: "current" } : { browsers: "last 2 versions" }
        }
      ]
    ]
  };
};
