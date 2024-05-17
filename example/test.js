"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var tester_1 = require("../src/tester");
var config = [
    {
        endpoint: "/",
        requestType: "GET",
        headers: {},
        body: {},
    },
];
var url = "http://127.0.0.1:4000";
(0, tester_1.default)(url, config);
