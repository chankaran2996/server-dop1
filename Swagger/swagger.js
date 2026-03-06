// package.json must include: "type": "module"

import generateSwagger from 'swagger-autogen';

const options = {
    openapi: "3.0.0",
    language: "en-US",
    disableLogs: false,
    autoHeaders: false,
    autoQuery: false,
    autoBody: false,
};

const swaggerDocument = {
    // openapi: "3.0.0",
    info: {
        version: "1.0.0",
        title: "Chart-app API",
        description: `
API for Mapats testing suite.

**Usage Instructions:**

1. First, use the **Login** endpoint (\`POST /api/auth/login\`) by providing your email and password.
2. The login response will set a cookie in your browser containing a JWT token.
3. For all subsequent requests to protected endpoints, ensure that the cookie is included in your requests to authenticate.

`,
        contact: {
            name: "API Support",
            email: "chandrasekaran2996@gmail.com",
        },
    },
    host: "localhost:8080",
    basePath: "/",
    schemes: ["http"],
    consumes: ["application/json"],
    produces: ["application/json"],
    definitions: {
       
    },
};

const swaggerFile = "./swagger/swagger.json";
const apiRouteFile = ["../server.js"];


// Generate swagger JSON
generateSwagger(swaggerFile, apiRouteFile, swaggerDocument, options);