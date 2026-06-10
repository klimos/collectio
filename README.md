# Collectio

Simple collection management application built with Spring Boot and Angular.


## Tech stack
- Java 25
- Spring Boot 4
- Angular 21
- Node.js 22
- SQLite 3


## Run locally

### Backend (Spring Boot)
- `scripts/springStart.sh`    - start backend
- `scripts/springStop.sh`     - stop backend
- `scripts/springStatus.sh`   - backend status

### Frontend (Angular)
- `scripts/ngStart.sh`        - start frontend
- `scripts/ngStop.sh`         - stop frontend
- `scripts/ngStatus.sh`       - frontend status

### Full application
- `scripts/startAll.sh`       - start backend and frontend
- `scripts/stopAll.sh`        - stop backend and frontend
- `scripts/statusAll.sh`      - full system status


## Testing
Collectio app is covered with following automated tests:
- Java integration tests to cover API controllers
- Playwright UI tests to cover web browser user interface

Tests can be executed via provided shell scripts and each set of tests starts with restoring database from a backup file.

### Database Backup
- `scripts/tests/backupDb.sh`               - creates new DB backup file (old one is kept as a copy)
- `scripts/tests/restoreDb.sh`              - restores DB from a backup file (current DB is discarded)

### Running Tests
- `scripts/tests/runIntegrationTests.sh`    - executes Integration Tests
- `scripts/tests/runUiTests.sh`             - executes Playwright UI Tests


## Application URLs
- Backend API: `http://localhost:8080`
- Frontend UI: `http://localhost:4200`
