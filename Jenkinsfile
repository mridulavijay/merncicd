pipeline {
    agent any
    tools {
        nodejs 'Node 24' // Must match the name in Manage Jenkins > Tools
    }
    environment {
        APP_HOST = 'ubuntu@<APP_PRIVATE_IP>'
        APP_DIR  = '/var/www/mern-app'
    }

    stages {
        stage('Install') {
            steps {
                dir('BlogAppBackend') { sh 'npm ci' }
                dir('BlogAppFrontend') { sh 'npm ci' }
            }
        }

        stage('Test') {
            steps {
                dir('BlogAppBackend') { sh 'npm test --if-present' }
                dir('BlogAppFrontend'){ sh 'CI=true npm test --if-present' }
            }
        }

        stage('Build client') {
            steps {
                dir('BlogAppFrontend') { sh 'npm run build' }
            }
        }

        stage('Deploy') {
            steps {
                sshagent(credentials: ['app-server-ssh']) {
                    sh '''
                        SSH='ssh -o StrictHostKeyChecking=no'

                        # Backend (keeps the .env on the server)
                        rsync -az --delete -e "$SSH" \
                          --exclude node_modules --exclude .env \
                          BlogAppBackend/ $APP_HOST:$APP_DIR/BlogAppBackend/

                        # Frontend (use client/dist/ if you use Vite)
                        rsync -az --delete -e "$SSH" \
                          BlogAppFrontend/build/ $APP_HOST:$APP_DIR/BlogAppFrontend/

                        # Install prod deps and (re)start the API
                        $SSH $APP_HOST "cd $APP_DIR/BlogAppBackend && \
                          npm ci --omit=dev && \
                          pm2 startOrReload ecosystem.config.js --update-env && \
                          pm2 save"
                    '''
                }
            }
        }
    }

    post {
        success { echo 'Deployed successfully' }
        failure { echo 'Pipeline failed, check the console output' }
    }
}
