require("@expo/metro-runtime");

const { network } = require("./src/mocks/network");
network.enable();

require("expo-router/entry");
