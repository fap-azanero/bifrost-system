# Etapa de construcción (Build)
FROM maven:3.9.6-eclipse-temurin-22 AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
# Construimos el jar omitiendo las pruebas para agilizar el despliegue
RUN mvn clean package -DskipTests

# Etapa de ejecución (Run)
FROM eclipse-temurin:22-jdk-alpine
WORKDIR /app
COPY --from=build /app/target/system-0.0.1-SNAPSHOT.jar app.jar
EXPOSE 8081
ENTRYPOINT ["java","-jar","app.jar"]
