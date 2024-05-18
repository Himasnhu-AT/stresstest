# StressTest

> ##### DEMO

StressTest is a JavaScript library designed for stress testing the performance of your servers. By simulating high loads and multiple concurrent requests, StressTest helps you identify potential bottlenecks and optimize your server performance.

## Features

- **Easy to Use**: Simple and intuitive API for setting up and running stress tests.
- **Concurrent Requests**: Simulate multiple users by sending concurrent requests to your server.
- **Customizable**: Configure the number of requests, concurrency levels, and other parameters.
- **Detailed Reports**: Get detailed reports on response times, success rates, and errors.
- **Extensible**: Easily extendable to include custom logic for request generation and response handling.

## Installation

To install StressTest, you can use npm:

```bash
npm install stresstest
```

Or add it to your project using a script tag:

```html
<script src="https://cdn.jsdelivr.net/npm/stresstest/stresstest.min.js"></script>
```

## Usage

Here's a basic example of how to use StressTest:

```javascript
const StressTest = require("stresstest");

const options = {
  url: "http://your-server-url.com/api",
  method: "GET",
  headers: {
    "Content-Type": "application/json",
  },
  concurrency: 10, // Number of concurrent requests
  requests: 100, // Total number of requests
};

const stressTest = new StressTest(options);

stressTest
  .run()
  .then((results) => {
    console.log("Stress Test Results:", results);
  })
  .catch((err) => {
    console.error("Error running stress test:", err);
  });
```

### Configuration Options

- `url`: The URL of the server to be tested.
- `method`: The HTTP method to use for the requests (e.g., 'GET', 'POST').
- `headers`: An object containing request headers.
- `concurrency`: Number of concurrent requests to be sent.
- `requests`: Total number of requests to be sent during the test.
- `body`: The request body for POST/PUT requests (optional).

### Example with POST Request

```javascript
const StressTest = require("stresstest");

const options = {
  url: "http://your-server-url.com/api",
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ key: "value" }),
  concurrency: 5, // Number of concurrent requests
  requests: 50, // Total number of requests
};

const stressTest = new StressTest(options);

stressTest
  .run()
  .then((results) => {
    console.log("Stress Test Results:", results);
  })
  .catch((err) => {
    console.error("Error running stress test:", err);
  });
```

## Results

The results object returned by the `run` method contains detailed information about the test:

- `totalRequests`: Total number of requests sent.
- `totalFailures`: Number of requests that failed.
- `totalSuccess`: Number of requests that succeeded.
- `averageResponseTime`: Average response time in milliseconds.
- `responseTimes`: Array of individual response times.
- `errors`: Array of error messages for failed requests.

## Contributing

Contributions are welcome! Please read the [contributing guidelines](CONTRIBUTING.md) for more details.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## Contact

For any questions or feedback, please open an issue on GitHub or contact the maintainer at [email@example.com](mailto:email@example.com).

---

Happy Testing!
