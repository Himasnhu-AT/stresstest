"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const axios_1 = require("axios");
async function stressTest(url, configs) {
    const maxConcurrentRequests = 1000;
    const maxTotalRequests = 10000;
    const requestIncrement = 100;
    for (let requestCount = 100; requestCount <= maxTotalRequests; requestCount += requestIncrement) {
        const promises = [];
        const start = Date.now();
        let activeRequests = 0;
        let successfulRequests = 0;
        let failedRequests = 0;
        const executeRequest = async (config) => {
            try {
                await (0, axios_1.default)({
                    method: config.requestType,
                    url: url + config.endpoint,
                    headers: config.headers,
                    data: config.body,
                });
                successfulRequests++;
            }
            catch (error) {
                console.error("Request failed:", error.message);
                failedRequests++;
            }
            finally {
                activeRequests--;
            }
        };
        for (let i = 0; i < requestCount; i++) {
            for (const config of configs) {
                while (activeRequests >= maxConcurrentRequests) {
                    await new Promise((resolve) => setTimeout(resolve, 10));
                }
                activeRequests++;
                promises.push(executeRequest(config));
            }
        }
        await Promise.all(promises);
        const end = Date.now();
        const avgResponseTime = (end - start) / requestCount;
        console.log("Sent ${requestCount * configs.length} requests.");
        console.log("Successful requests: ${successfulRequests}");
        console.log("Failed requests: ${failedRequests}");
        console.log("Average response time: ${avgResponseTime} ms");
    }
}
exports.default = stressTest;
//# sourceMappingURL=tester.js.map