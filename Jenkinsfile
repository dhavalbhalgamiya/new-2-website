pipeline {
    agent {label 'test'}
    parameters {
        string(name: 'imageName', defaultValue: 'new2-website', description: 'name of the image you are going to build')
        string(name: 'region', defaultValue: 'eu-central-1', description: 'region in which you have repo')
        string(name: 'imageTag', defaultValue: '', description: 'region in which you have repo')
        string(name: 'account', defaultValue: '851544486222', description: 'give account number')
        string(name: 'ec2', defaultValue: '3.64.22.98', description: 'region in which you have repo')
        password(name: 'AWS_Access_key', defaultValue: '', description: 'Enter a Access key')
        password(name: 'AWS_Secret_key', defaultValue: '', description: 'Enter a secret access key')
    }
    stages {
        stage('Continuos-integration') {
            steps {
                sh '''
                echo "hello"
                curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
                unzip awscliv2.zip
                ./aws/install
                docker build -t $imageName:$imageTag .
                mkdir ~/.aws 
                cd ~/.aws
                echo "[default]" >> config
                echo "[default]" >> credentials
                echo "region = $region" >> config
                echo "output = json" >> config
                echo "aws_access_key_id = $AWS_Access_key" >> credentials
                echo "aws_secret_access_key = $AWS_Secret_key" >> credentials
                docker ps
                ls -la
                docker tag $imageName:$imageTag $account.dkr.ecr.$region.amazonaws.com/$imageName:$imageTag
                aws ecr get-login-password --region $region | docker login --username AWS --password-stdin $account.dkr.ecr.$region.amazonaws.com
                docker push $account.dkr.ecr.$region.amazonaws.com/$imageName:$imageTag
                '''
            }
        }
       stage('Continuos-Delivary') {
          steps {
            sshagent (credentials: ['new2']) {
                sh '''
                ssh -o StrictHostKeyChecking=no 'ubuntu'@$ec2 uname -a
                ssh -o StrictHostKeyChecking=no 'ubuntu'@$ec2 "ssh -i new2-private.pem ubuntu@10.0.4.174 sh website.sh"
                '''
             }
          }
       
       }
    }    
    
}