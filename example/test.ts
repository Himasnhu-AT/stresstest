import stressTest, { TestConfig } from "../src/tester";

const config: TestConfig[] = [
  {
    endpoint: "/",
    requestType: "GET",
    headers: {},
    body: {},
  },
];
const url = "http://127.0.0.1:4000";

stressTest(url, config);
