pipeline {
    agent any

    environment {
        S3_BUCKET = "my-first-frontend-server"
        AWS_REGION = "ap-southeast-2"
    }

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main', url: 'https://github.com/Sam1607/myproject-frontend.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Build React App') {
            steps {
                sh 'npm run build'
            }
        }

        stage('Upload to S3') {
            steps {
                sh """
                aws s3 sync build/ s3://$S3_BUCKET/ --delete --region $AWS_REGION
                """
            }
        }
    }

    post {
        success {
            echo "Frontend successfully deployed to S3!"
        }
        failure {
            echo "Frontend deployment failed. Check Jenkins logs."
        }
    }
}

