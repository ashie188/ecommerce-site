pipeline {
  agent any

  environment {
    AWS_DEFAULT_REGION = 'us-east-1'
    EKS_CLUSTER_NAME = 'ecommerce-eks'
    VITE_API_URL = ''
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
  }
}
