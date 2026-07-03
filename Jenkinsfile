pipeline {
    agent any

    environment {
        IMAGE_NAME = "techsphere-website"
        IMAGE_TAG = "latest"
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Cloning repository from GitHub...'
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                echo 'Building Docker image for the website...'
                sh "docker build -t ${IMAGE_NAME}:${IMAGE_TAG} ."
            }
        }

        stage('Run Container (Test)') {
            steps {
                echo 'Running container to verify build...'
                sh """
                    docker rm -f ${IMAGE_NAME}-test || true
                    docker run -d --name ${IMAGE_NAME}-test -p 8090:80 ${IMAGE_NAME}:${IMAGE_TAG}
                    sleep 5
                    curl -f http://localhost:8090 || exit 1
                    docker rm -f ${IMAGE_NAME}-test
                """
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                echo 'Deploying to Kubernetes cluster...'
                sh """
                    kubectl apply -f k8s/deployment.yaml
                    kubectl apply -f k8s/service.yaml
                """
            }
        }
    }

    post {
        success {
            echo 'Pipeline completed successfully! Website deployed.'
        }
        failure {
            echo 'Pipeline failed. Check console output for details.'
        }
    }
}
