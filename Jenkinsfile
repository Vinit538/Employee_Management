pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Getting source code'
                checkout scm
            }
        }

        stage('Build Docker Images') {
            steps {
                echo 'Building Angular and Spring Boot images'
                bat 'docker compose build'
            }
        }

        stage('Deploy Application') {
            steps {
                echo 'Starting Employee Management'
                bat 'docker compose up -d'
            }
        }
    }

    post {
        success {
            echo 'Application deployed successfully!'
        }

        failure {
            echo 'Pipeline failed. Check the console output.'
        }
    }
}
