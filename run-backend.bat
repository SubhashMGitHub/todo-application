@echo off
echo Running backend from: %~dp0backend
cd /d "%~dp0backend"
mvn spring-boot:run
