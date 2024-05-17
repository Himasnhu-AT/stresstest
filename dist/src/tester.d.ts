import { Method } from "axios";
export type TestConfig = {
    endpoint: string;
    requestType: Method;
    headers: Record<string, unknown>;
    body: Record<string, unknown>;
};
declare function stressTest(url: string, configs: TestConfig[]): Promise<void>;
export default stressTest;
