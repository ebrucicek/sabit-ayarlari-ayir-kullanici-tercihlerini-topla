let config = {
  appName: "FrontendApp",
  version: "1.2.0",
  theme: "dark",
  language: "tr",
  autoSave: true
};

let {appName, version, ...userPreferences} = config;

console.log(appName);
console.log(version);
console.log(userPreferences);