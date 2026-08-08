pipeline { agent any\n stages {\n stage('نصب پکیج‌ها') 
                              {\n steps {\n sh 'npm install'\n }\n }
                            \n stage('چک امنیتی پکیج‌ها') {\n steps 
                            {\n sh 'npm audit --audit-level=high'\n }
                          \n }\n }\n}
