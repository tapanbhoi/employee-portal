pipeline {
  agent any

  environment {
    BACKEND_IMAGE = 'your-registry/employee-portal-backend'
    FRONTEND_IMAGE = 'your-registry/employee-portal-frontend'
  }

  stages {
    stage('Backend Tests') {
      steps {
        dir('backend') {
          sh 'python -m venv .venv'
          sh '. .venv/bin/activate && pip install -r requirements.txt'
          sh '. .venv/bin/activate && pytest'
        }
      }
    }

    stage('Frontend Tests and Build') {
      steps {
        dir('frontend') {
          sh 'npm install'
          sh 'npm test'
          sh 'npm run build'
        }
      }
    }

    stage('Build Docker Images') {
      steps {
        sh 'docker build -t $BACKEND_IMAGE:$BUILD_NUMBER ./backend'
        sh 'docker build -t $FRONTEND_IMAGE:$BUILD_NUMBER ./frontend'
      }
    }

    stage('Push Docker Images') {
      when {
        expression { return env.DOCKER_PUSH == 'true' }
      }
      steps {
        sh 'docker push $BACKEND_IMAGE:$BUILD_NUMBER'
        sh 'docker push $FRONTEND_IMAGE:$BUILD_NUMBER'
      }
    }
  }
}
