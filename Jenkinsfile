pipeline {
  agent any
  stages {
    stage('نصب پکیج‌ها') {
      steps {
        sh 'npm install'
      }
    }
    stage('چک امنیتی پکیج‌ها') {
      steps {
        sh 'npm audit --audit-level=high'
      }
    }
  }
}
