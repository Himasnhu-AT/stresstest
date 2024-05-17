"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var axios_1 = require("axios");
function stressTest(url, configs) {
    return __awaiter(this, void 0, void 0, function () {
        var maxConcurrentRequests, maxTotalRequests, requestIncrement, _loop_1, requestCount;
        var _this = this;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    maxConcurrentRequests = 1000;
                    maxTotalRequests = 10000;
                    requestIncrement = 100;
                    _loop_1 = function (requestCount) {
                        var promises, start, activeRequests, successfulRequests, failedRequests, executeRequest, i, _i, configs_1, config, end, avgResponseTime;
                        return __generator(this, function (_b) {
                            switch (_b.label) {
                                case 0:
                                    promises = [];
                                    start = Date.now();
                                    activeRequests = 0;
                                    successfulRequests = 0;
                                    failedRequests = 0;
                                    executeRequest = function (config) { return __awaiter(_this, void 0, void 0, function () {
                                        var error_1;
                                        return __generator(this, function (_a) {
                                            switch (_a.label) {
                                                case 0:
                                                    _a.trys.push([0, 2, 3, 4]);
                                                    return [4 /*yield*/, (0, axios_1.default)({
                                                            method: config.requestType,
                                                            url: url + config.endpoint,
                                                            headers: config.headers, // Add type assertion
                                                            data: config.body,
                                                        })];
                                                case 1:
                                                    _a.sent();
                                                    successfulRequests++;
                                                    return [3 /*break*/, 4];
                                                case 2:
                                                    error_1 = _a.sent();
                                                    console.error("Request failed:", error_1.message);
                                                    failedRequests++;
                                                    return [3 /*break*/, 4];
                                                case 3:
                                                    activeRequests--;
                                                    return [7 /*endfinally*/];
                                                case 4: return [2 /*return*/];
                                            }
                                        });
                                    }); };
                                    i = 0;
                                    _b.label = 1;
                                case 1:
                                    if (!(i < requestCount)) return [3 /*break*/, 8];
                                    _i = 0, configs_1 = configs;
                                    _b.label = 2;
                                case 2:
                                    if (!(_i < configs_1.length)) return [3 /*break*/, 7];
                                    config = configs_1[_i];
                                    _b.label = 3;
                                case 3:
                                    if (!(activeRequests >= maxConcurrentRequests)) return [3 /*break*/, 5];
                                    // Wait until there is an available slot for a new request
                                    return [4 /*yield*/, new Promise(function (resolve) { return setTimeout(resolve, 10); })];
                                case 4:
                                    // Wait until there is an available slot for a new request
                                    _b.sent();
                                    return [3 /*break*/, 3];
                                case 5:
                                    activeRequests++;
                                    promises.push(executeRequest(config));
                                    _b.label = 6;
                                case 6:
                                    _i++;
                                    return [3 /*break*/, 2];
                                case 7:
                                    i++;
                                    return [3 /*break*/, 1];
                                case 8: return [4 /*yield*/, Promise.all(promises)];
                                case 9:
                                    _b.sent();
                                    end = Date.now();
                                    avgResponseTime = (end - start) / requestCount;
                                    console.log("Sent ${requestCount * configs.length} requests.");
                                    console.log("Successful requests: ${successfulRequests}");
                                    console.log("Failed requests: ${failedRequests}");
                                    console.log("Average response time: ${avgResponseTime} ms");
                                    return [2 /*return*/];
                            }
                        });
                    };
                    requestCount = 100;
                    _a.label = 1;
                case 1:
                    if (!(requestCount <= maxTotalRequests)) return [3 /*break*/, 4];
                    return [5 /*yield**/, _loop_1(requestCount)];
                case 2:
                    _a.sent();
                    _a.label = 3;
                case 3:
                    requestCount += requestIncrement;
                    return [3 /*break*/, 1];
                case 4: return [2 /*return*/];
            }
        });
    });
}
exports.default = stressTest;
