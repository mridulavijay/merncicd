pipeline {
  agent any
 
  environment {
    REGISTRY_USER = 'mridulavijay'
    IMAGE_SERVER  = "${REGISTRY_USER}/mern-server"
    IMAGE_CLIENT  = "${REGISTRY_USER}/mern-client"
    TAG           = "${BUILD_NUMBER}"
    DOCKERHUB     = credentials('dockerhub-creds')
  }
 
  stages {
    stage('Checkout') {
      steps { checkout scm }
    }
 
    stage('Test') {
      steps {
        sh '''
          docker run --rm -u $(id -u):$(id -g) -e HOME=/tmp \
            -v "$WORKSPACE/BlogAppBackend":/app -w /app node:22-alpine \
            sh -c "npm ci && npm test --if-present"
        '''
      }
    }
 
    stage('Build Images') {
      steps {
        sh '''
          docker build -t $IMAGE_SERVER:$TAG \
            -t $IMAGE_SERVER:latest ./BlogAppBackend
          docker build -t $IMAGE_CLIENT:$TAG \
            -t $IMAGE_CLIENT:latest ./BlogAppFrontend
        '''
      }
    }
 
    stage('Push Images') {
      steps {
        sh '''
          echo "$DOCKERHUB_PSW" | docker login \
            -u "$DOCKERHUB_USR" --password-stdin
          docker push $IMAGE_SERVER:$TAG
          docker push $IMAGE_SERVER:latest
          docker push $IMAGE_CLIENT:$TAG
          docker push $IMAGE_CLIENT:latest
        '''
      }
    }
 
    stage('Deploy') {
      steps {
        withCredentials([file(credentialsId: 'mern-env-file',
                           variable: 'ENV_FILE')]) {
          sh '''
            cp "$ENV_FILE" .env
            docker compose pull
            docker compose up -d --remove-orphans
          '''
        }
      }
    }
 
    stage('Smoke Test') {
      steps {
        sh 'sleep 15 && curl -fsS http://localhost/ > /dev/null'
      }
    }
  }
 
  post {
    always {
      sh 'docker logout || true; docker image prune -f'
    }
  }
}
