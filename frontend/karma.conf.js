// Karma configuration file, see link for more information
// https://karma-runner.github.io/1.0/config/configuration-file.html

module.exports = function (config) {
  config.set({
    basePath: '',
    frameworks: ['jasmine', '@angular-devkit/build-angular'],
    plugins: [
      require('karma-jasmine'),
      require('karma-chrome-launcher'),
      require('karma-jasmine-html-reporter'),
      require('karma-coverage'),
      require('@angular-devkit/build-angular/plugins/karma')
    ],
    client: {
      jasmine: {},
      clearContext: false // leave Jasmine Spec Runner output visible in browser
    },
    jasmineHtmlReporter: {
      suppressAll: true // removes the duplicated traces
    },
    // === CONFIGURATION COVERAGE pour SonarQube ===
    coverageReporter: {
      dir: require('path').join(__dirname, './coverage/frontend'), // dossier final
      subdir: '.', // sous-dossier courant
      reporters: [
        { type: 'html' },                        // rapport HTML
        { type: 'lcovonly', file: 'lcov.info' }, // fichier LCOV pour SonarQube
        { type: 'text-summary' }                 // résumé console
      ],
      fixWebpackSourcePaths: true
    },
    reporters: ['progress', 'kjhtml', 'coverage'], // inclut coverage
    browsers: ['ChromeHeadlessNoSandbox'],        // headless pour CI / SonarQube
    customLaunchers: {
      ChromeHeadlessNoSandbox: {
        base: 'ChromeHeadless',
        flags: [
          '--no-sandbox',
          '--disable-setuid-sandbox',
          '--disable-gpu'
        ]
      }
    },
    port: 9876,
    colors: true,
    logLevel: config.LOG_INFO,
    autoWatch: false,
    singleRun: true,           // exécute une seule fois les tests
    restartOnFileChange: false
  });
};
