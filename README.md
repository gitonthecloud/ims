# README #


## Summary ##
This is a simple implementation of an Inventory Management System. The system will be referred
as IMS in short.

## High Level Architecture Details ##
The IMS consists of three main components, the front-end, back-end and data-layer.

The front-end was coded in React with HTML and CSS. Furthermore, it relies on the following third-party libraries:
* Material UI - for simple, modern UI look-and-feel
* React Testing Library - for unit testing
* Jest - for mocking in unit tests
* Axios - for making http requests
* Jotai - for global state management
* React Router - for routing
* String Crypto - for encryption and decryption

The back-end was coded in Python. It relies on the following third-party libraries and
frameworks:
* FastAPI - for API, http request handling, CORS, OAuth, Dependency Injection,
            automatic error response
* SQLAlchemy - for ORM based database CRUD operations
* JSON - for parsing JSON data
* Bcrypt - for password hashing
* JWT - for JWT authentication with Cookies or Bearer Token
* Typing - for type hints
* Pydantic - for automatic data validation

FastAPI also provides automatic documentation for API end points. To access these,
start the FastAPI server. Afterward, visit the "/redoc". An example of the entire
url may look like "http://localhost:8000/redoc".

The data-layer was implemented using PostgreSQL. The software entities in a IMS were
identified and subsequently defined in a relational schema. Please refer to the
documents in the directory "~/database" for more details.

## Set up ##

### Runtime Dependencies ###
The IMS app requires the following runtime conditions:

1. PostgreSQL is running
2. Ensure that port 3000 and 8000 are free


### Configuration ###

* Before starting the back-end, ensure that an environment variable DATABASE_URL is defined.
  This can be defined in a start up script. This is already provided as
  "~/ims-back/startup.sh".



### How to run tests ###

1. For front-end unit test,
   a. cd ~/ims-front
   b. npm test

2. For back-end unit test,
   a. change environment variable DATABASE_URL to point to a test database
   b. cd ~/ims-back
   c. pytest

3. FastAPI's SwaggerUI documentation also provides a testing portal. Visit
   "http://localhost:8000/doc".


### Deployment instructions ###

1. sudo systemctl start postgresql
2. cd ~/ims-back
3. python3 -m venv ims-back-venv
4. source ./ims-back-venv/bin/activate
5. pip install -r requirements.txt
6. bash startup.sh
7. cd ~/ims-front
8. npm i
9. npm start


### Future Enhancements ###

1. Fix the hardcoded backend url reference in front-end
2. Make the port numbers used by the app configurable
3. Use Material UI in the remainder components
4. Complete the "forgot password" flow
5. Create docker image of the app and use it for deployment
6. Integrate GitHub repo with CircleCI for Continuous Integration
7. Implement the rest of the features of the IMS


## Licence

© 2026 Swee Hing Lee (All rights reserved)

This repository is publicly viewable for portfolio and evaluation purposes only; it is not open source.
