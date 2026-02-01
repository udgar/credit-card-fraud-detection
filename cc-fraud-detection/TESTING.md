# Testing Procedure

This project uses **JUnit** for testing and **Maven** for build and test execution.

## Prerequisites

Ensure you have the following installed:
- Java 17
- Maven

## Running Tests

To run all tests, executing the following command in the project root:

```bash
mvn test
```

## Test Structure

The tests are located in `src/test/java/com/example/fraud_detection/`.

- **Controller Tests**: Validate the REST API endpoints.
- **Service Tests**: Validate the business logic for credit card validation and network detection.

## Test Reports

After running the tests, surefire reports are generated in:
`target/surefire-reports`
