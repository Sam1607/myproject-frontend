pipeline {
  agent any

  environment {
    S3_BUCKET = "my-first-frontend-server"
    AWS_REGION = "ap-southeast-2"
  }

  stages {
    stage('Checkout') {
      steps {
        git 'https://github.com/YOUR_USERNAME/frontend-repo.git'
      }
    }

    stage('Build Frontend') {
      steps {
        sh 'npm install'
        sh 'npm run build'
      }
    }

    stage('Upload to S3') {
      steps {
        sh 'aws s3 sync build/ s3://$S3_BUCKET/ --delete --region $AWS_REGION'
      }
    }
  }
}
