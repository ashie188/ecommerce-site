pipeline {
  agent any

  environment {
    AWS_DEFAULT_REGION = 'us-east-1'
    EKS_CLUSTER_NAME = 'ecommerce-eks'
  }

  stages {
    stage('Build') {
      steps {
        echo 'building the application'

        dir('backend') {
          sh 'npm install'
        }

        dir('frontend') {
          sh 'npm install'
          sh 'npm run build'
        }
      }
    }

    stage('Docker Build') {
      steps {
        withCredentials([
      usernamePassword(
        credentialsId: 'dockerhub-credentials',
        usernameVariable: 'DOCKERHUB_USERNAME',
        passwordVariable: 'DOCKERHUB_PASSWORD'
      )
    ]) {
          sh '''
        echo "Building application images"

        docker compose build
        docker images
      '''
        }
      }
    }

    stage('Docker Push') {
      steps {
        withCredentials([
      usernamePassword(
        credentialsId: 'dockerhub-credentials',
        usernameVariable: 'DOCKERHUB_USERNAME',
        passwordVariable: 'DOCKERHUB_PASSWORD'
      )
    ]) {
          sh '''
        echo "$DOCKERHUB_PASSWORD" | docker login \
          -u "$DOCKERHUB_USERNAME" --password-stdin

        docker compose push

        docker logout
      '''
        }
      }
    }

    stage('terraform setup') {
        steps {
          dir('terraform/eks') {
            sh '''
            echo "creating terraform eks"
            terraform init
            terraform validate
            terraform plan
            terraform apply -auto-approve
            '''
          }
        }
    }

    stage('Configure Kubeconfig') {
      steps {
        sh '''
          echo "Configuring Kubernetes access"

          aws eks update-kubeconfig \
            --region $AWS_DEFAULT_REGION \
            --name $EKS_CLUSTER_NAME

          kubectl get nodes
        '''
      }
    }

    stage('Create Namespace and DB Secret') {
      steps {
        sh 'kubectl apply -f kubernetes/namespace.yaml'

        withCredentials([
            string(credentialsId: 'db-password', variable: 'DB_PASSWORD')
        ]) {
            sh '''
                set +x
                kubectl create secret generic postgres-secret \
                  -n ecommerce \
                  --from-literal=POSTGRES_USER=ecommerce \
                  --from-literal=POSTGRES_PASSWORD="$DB_PASSWORD" \
                  --from-literal=POSTGRES_DB=ecommerce \
                  --from-literal=DATABASE_URL="postgresql://ecommerce:$DB_PASSWORD@postgres-service:5432/ecommerce" \
                  --dry-run=client -o yaml | kubectl apply -f -
            '''
        }
      }
    }

    stage('Deploy Database') {
      steps {
        sh '''
            kubectl apply -f kubernetes/database/

            kubectl rollout status deployment/postgres \
              -n ecommerce --timeout=300s
        '''
      }
    }

    stage('Database Migration') {
      steps {
        sh '''
            kubectl delete job ecommerce-migration \
              -n ecommerce --ignore-not-found

            kubectl apply -f kubernetes/migration/

            kubectl wait --for=condition=complete \
              job/ecommerce-migration -n ecommerce --timeout=300s
        '''
      }
    }

    stage('Deploy Backend') {
      steps {
        sh '''
                    kubectl apply -f kubernetes/backend/
                    kubectl rollout restart deployment/backend -n ecommerce
                    kubectl rollout status deployment/backend \
                      -n ecommerce --timeout=300s
                '''
      }
    }

    stage('Deploy Frontend') {
      steps {
        sh '''
                    kubectl apply -f kubernetes/frontend/
                    kubectl rollout restart deployment/frontend -n ecommerce
                    kubectl rollout status deployment/frontend \
                      -n ecommerce --timeout=300s
                '''
      }
    }
    stage('Verify Deployment') {
      steps {
        sh '''
            kubectl get pods -n ecommerce
            kubectl get services -n ecommerce
            kubectl get deployments -n ecommerce
        '''
      }
    }
  }
}
