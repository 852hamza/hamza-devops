export type ProjectFocus =
  | 'CI/CD'
  | 'Infrastructure as Code'
  | 'Containers'
  | 'Applications'
  | 'Databases'
  | 'Web Delivery';

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
  evidenceUrl: string;
}

export interface ProjectFact {
  label: string;
  value: string;
}

export interface ProjectStep {
  title: string;
  detail: string;
  command?: string;
}

export interface ProjectEvidence {
  label: string;
  path: string;
  summary: string;
  url: string;
}

export interface PortfolioProject {
  id: number;
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  category: 'devops';
  platform: string;
  status: string;
  maturity: string;
  outcome: string;
  image: string;
  thumbnail: string;
  imageAlt: string;
  screenshots: ProjectScreenshot[];
  technologies: string[];
  focusAreas: ProjectFocus[];
  githubLink: string;
  forkLink: string;
  websiteLink?: string;
  attributionUrl?: string;
  sourceNote: string;
  repositoryFacts: ProjectFact[];
  architecture: string[];
  implemented: string[];
  runSteps: ProjectStep[];
  evidence: ProjectEvidence[];
  auditFindings: string[];
  nextImprovements: string[];
  lastVerified: string;
}

export const PROJECT_FOCUSES: Array<'All' | ProjectFocus> = [
  'All',
  'CI/CD',
  'Infrastructure as Code',
  'Containers',
  'Applications',
  'Databases',
  'Web Delivery',
];

export const PROJECTS: PortfolioProject[] = [
  {
    id: 1,
    slug: 'devops-starter-docker-actions-terraform',
    title: 'DevOps Starter App: Docker, GitHub Actions, and AWS EC2',
    shortTitle: 'DevOps Starter Delivery Lab',
    description:
      'A runnable Node.js dashboard with health and version endpoints, a Docker image workflow, Docker Hub publication through GitHub Actions, and Terraform paths for both a local resource and an AWS EC2 deployment.',
    category: 'devops',
    platform: 'AWS',
    status: 'Working repository',
    maturity: 'Reproducible delivery lab',
    outcome:
      'The repository connects application code, container packaging, CI image metadata, and EC2 bootstrap automation in one documented workshop flow.',
    image: '/images/github-projects/devops-starter/dashboard.png',
    thumbnail: '/images/github-projects/devops-starter/thumbnail.webp',
    imageAlt: 'Running DevOps Starter Dashboard showing local environment and version data',
    screenshots: [
      {
        src: '/images/github-projects/devops-starter/dashboard.png',
        alt: 'Running DevOps Starter Dashboard showing local environment and version data',
        caption:
          'Application executed from the public repository with the version endpoint returning environment, version, and Git commit data.',
        evidenceUrl: 'https://github.com/852hamza/Devops-testing/tree/main/public',
      },
      {
        src: '/images/github-projects/devops-starter/github-actions.png',
        alt: 'GitHub page showing the Docker Hub GitHub Actions workflow',
        caption:
          'Repository workflow using Docker Buildx, Docker Hub secrets, metadata tags, and build-push-action.',
        evidenceUrl:
          'https://github.com/852hamza/Devops-testing/blob/main/.github/workflows/ci-dockerhub.yml',
      },
      {
        src: '/images/github-projects/devops-starter/terraform-ec2.png',
        alt: 'GitHub page showing the Terraform AWS EC2 configuration',
        caption:
          'Terraform configuration for an EC2 host, generated SSH key, security group, and Docker user-data bootstrap.',
        evidenceUrl:
          'https://github.com/852hamza/Devops-testing/blob/main/terraform/aws-ec2/main.tf',
      },
    ],
    technologies: [
      'Node.js',
      'Express',
      'Docker',
      'GitHub Actions',
      'Docker Hub',
      'Terraform',
      'AWS EC2',
      'Amazon Linux',
    ],
    focusAreas: ['CI/CD', 'Infrastructure as Code', 'Containers', 'Applications'],
    githubLink: 'https://github.com/852hamza/Devops-testing',
    forkLink: 'https://github.com/852hamza/Devops-testing/fork',
    sourceNote:
      'This is a public, non-fork repository in the 852hamza GitHub account. The screenshots above were captured from its running application and exact source files, not from stock photography.',
    repositoryFacts: [
      { label: 'Repository', value: '852hamza/Devops-testing' },
      { label: 'Default branch', value: 'main' },
      { label: 'GitHub language', value: 'HTML' },
      { label: 'Last repository push', value: '11 Dec 2025' },
      { label: 'Visibility', value: 'Public, non-fork' },
      { label: 'Evidence', value: '3 verified screenshots' },
    ],
    architecture: [
      'Node.js dashboard',
      'Docker image',
      'GitHub Actions',
      'Docker Hub',
      'Terraform',
      'AWS EC2 user data',
    ],
    implemented: [
      'Express application serving a dashboard plus /health and /version JSON endpoints',
      'Node 20 Alpine Docker image with build arguments for version and Git commit metadata',
      'GitHub Actions workflow that builds and publishes branch, commit SHA, and latest image tags',
      'Terraform local-provider example for a no-cost Infrastructure as Code demonstration',
      'Terraform AWS configuration that creates an EC2 host and starts the published container with user data',
      'README instructions covering local run, Docker, GitHub secrets, Terraform apply, SSH, and destroy',
    ],
    runSteps: [
      {
        title: 'Clone and install',
        detail:
          'Clone the repository and install the lockfile dependencies. Use Node.js 18 or newer as documented by the project.',
        command:
          'git clone https://github.com/852hamza/Devops-testing.git\ncd Devops-testing\nnpm install',
      },
      {
        title: 'Run and verify the application',
        detail:
          'Start the dashboard, then verify the application and release metadata endpoints before building an image.',
        command:
          'npm start\ncurl http://localhost:3000/health\ncurl http://localhost:3000/version',
      },
      {
        title: 'Build the container',
        detail:
          'Build the same image used by CI and run it locally with an explicit host-to-container port mapping.',
        command:
          'docker build -t devops-starter-app .\ndocker run --rm -p 3000:3000 devops-starter-app',
      },
      {
        title: 'Configure GitHub Actions',
        detail:
          'Add DOCKERHUB_USERNAME and DOCKERHUB_TOKEN as repository Actions secrets. A push to main or master triggers the image build and publication workflow.',
      },
      {
        title: 'Plan the AWS deployment',
        detail:
          'Authenticate the AWS CLI with a sandbox account, review the EC2 plan, and pass the Docker Hub username expected by user data.',
        command:
          'terraform -chdir=terraform/aws-ec2 init\nterraform -chdir=terraform/aws-ec2 plan -var="dockerhub_username=<username>"',
      },
      {
        title: 'Apply, test, and destroy',
        detail:
          'Apply only after reviewing cost and network exposure. Test the public output, retain evidence, and destroy the lab when finished.',
        command:
          'terraform -chdir=terraform/aws-ec2 apply -var="dockerhub_username=<username>"\nterraform -chdir=terraform/aws-ec2 destroy -var="dockerhub_username=<username>"',
      },
    ],
    evidence: [
      {
        label: 'Project runbook',
        path: 'README.md',
        summary: 'Local, Docker, CI, EC2, SSH, and teardown instructions.',
        url: 'https://github.com/852hamza/Devops-testing/blob/main/README.md',
      },
      {
        label: 'Container build',
        path: 'Dockerfile',
        summary: 'Node 20 Alpine image with version and commit build arguments.',
        url: 'https://github.com/852hamza/Devops-testing/blob/main/Dockerfile',
      },
      {
        label: 'Image delivery workflow',
        path: '.github/workflows/ci-dockerhub.yml',
        summary: 'Buildx, Docker Hub authentication, metadata, build, and push steps.',
        url:
          'https://github.com/852hamza/Devops-testing/blob/main/.github/workflows/ci-dockerhub.yml',
      },
      {
        label: 'AWS infrastructure',
        path: 'terraform/aws-ec2/main.tf',
        summary: 'Key generation, security group, EC2, and Docker bootstrap resources.',
        url:
          'https://github.com/852hamza/Devops-testing/blob/main/terraform/aws-ec2/main.tf',
      },
    ],
    auditFindings: [
      'The AWS example uses the default VPC and permits public SSH; treat it as a workshop configuration, not a production baseline.',
      'A local dependency install reported four package vulnerabilities at verification time, including one high severity item.',
      'The repository tracks a non-secret .env file even though the README describes an .env.example workflow.',
    ],
    nextImprovements: [
      'Replace public SSH with AWS Systems Manager Session Manager and restrict inbound traffic to a load balancer.',
      'Add application tests, dependency review, Trivy image scanning, and a required pull-request quality gate.',
      'Use an S3/DynamoDB Terraform backend, dedicated VPC modules, immutable image digests, and environment-specific variables.',
      'Rename the tracked environment file to .env.example and keep runtime values outside Git.',
    ],
    lastVerified: '25 Jul 2026',
  },
  {
    id: 2,
    slug: 'aws-jenkins-ecr-terraform-ansible',
    title: 'AWS Jenkins Delivery Lab with ECR, Terraform, and Ansible',
    shortTitle: 'AWS Jenkins Delivery Lab',
    description:
      'A Jenkins-based delivery repository that packages a Node.js sample application, pushes the image to Amazon ECR, deploys it to EC2, provisions AWS resources with Terraform, and configures hosts with Ansible.',
    category: 'devops',
    platform: 'AWS',
    status: 'Working repository',
    maturity: 'Infrastructure integration lab',
    outcome:
      'The repository demonstrates how Jenkins, ECR, EC2, Terraform, and Ansible fit around a small application, while preserving a clear hardening list before production use.',
    image: '/images/github-projects/aws-jenkins/jenkinsfile.png',
    thumbnail: '/images/github-projects/aws-jenkins/thumbnail.webp',
    imageAlt: 'GitHub page showing the Jenkins pipeline for the AWS delivery lab',
    screenshots: [
      {
        src: '/images/github-projects/aws-jenkins/jenkinsfile.png',
        alt: 'GitHub page showing the Jenkins pipeline for the AWS delivery lab',
        caption:
          'Jenkinsfile stages for checkout, Docker build, Amazon ECR authentication, image push, EC2 deployment, and cleanup.',
        evidenceUrl: 'https://github.com/852hamza/node-web-app/blob/master/Jenkinsfile',
      },
      {
        src: '/images/github-projects/aws-jenkins/ansible.png',
        alt: 'GitHub page showing the Ansible configuration playbook',
        caption:
          'Ansible playbook from the repository for Docker host preparation and application deployment.',
        evidenceUrl:
          'https://github.com/852hamza/node-web-app/blob/master/ansible/playbook.yml',
      },
      {
        src: '/images/github-projects/aws-jenkins/sample-app.png',
        alt: 'Running Node.js to-do sample application used by the delivery lab',
        caption:
          'The sample Node.js application executed locally from the repository. Application source attribution is documented below.',
        evidenceUrl: 'https://github.com/852hamza/node-web-app/tree/master/node-js',
      },
    ],
    technologies: [
      'Jenkins',
      'AWS',
      'Amazon ECR',
      'Amazon EC2',
      'Terraform',
      'Ansible',
      'Docker',
      'Node.js',
      'Express',
    ],
    focusAreas: ['CI/CD', 'Infrastructure as Code', 'Containers', 'Applications'],
    githubLink: 'https://github.com/852hamza/node-web-app',
    forkLink: 'https://github.com/852hamza/node-web-app/fork',
    attributionUrl: 'https://github.com/devenes/node-js-dummy-test',
    sourceNote:
      'The DevOps repository is public and marked as a non-fork by GitHub. Its Node.js to-do application is derived from the public devenes/node-js-dummy-test sample; the Jenkins, Terraform, and Ansible integration is the relevant work presented here.',
    repositoryFacts: [
      { label: 'Repository', value: '852hamza/node-web-app' },
      { label: 'Default branch', value: 'master' },
      { label: 'GitHub language', value: 'JavaScript' },
      { label: 'Last repository push', value: '06 Nov 2024' },
      { label: 'Project type', value: 'DevOps integration lab' },
      { label: 'Evidence', value: '3 verified screenshots' },
    ],
    architecture: [
      'GitHub source',
      'Jenkins pipeline',
      'Docker build',
      'Amazon ECR',
      'Amazon EC2',
      'Ansible host config',
    ],
    implemented: [
      'Declarative Jenkins pipeline with checkout, image build, ECR login, push, deploy, and cleanup stages',
      'Terraform configuration for an EC2 instance and inbound rules for SSH and the application port',
      'Ansible inventory and playbook for host package setup and Docker-based deployment',
      'Dockerfile and npm test script for the Node.js sample application',
      'Jenkins credential binding for the EC2 SSH private key',
    ],
    runSteps: [
      {
        title: 'Run the sample application',
        detail:
          'Verify the application independently before testing the delivery automation.',
        command:
          'git clone https://github.com/852hamza/node-web-app.git\ncd node-web-app/node-js\nnpm install\nnpm test\nnpm start',
      },
      {
        title: 'Review and parameterize Terraform',
        detail:
          'Replace the region, AMI, key name, and network inputs. Use an AWS profile or workload identity instead of access-key variables.',
        command:
          'terraform -chdir=terraform init\nterraform -chdir=terraform validate\nterraform -chdir=terraform plan',
      },
      {
        title: 'Prepare Ansible access',
        detail:
          'Update the inventory with the new host, verify SSH access, and run the playbook against a disposable EC2 instance.',
        command:
          'ansible all -i ansible/inventory -m ping\nansible-playbook -i ansible/inventory ansible/playbook.yml',
      },
      {
        title: 'Create the ECR repository',
        detail:
          'Create the repository in the target AWS account and grant the Jenkins role only the ECR actions required to publish images.',
        command:
          'aws ecr create-repository --repository-name node-web --region <region>',
      },
      {
        title: 'Configure Jenkins credentials',
        detail:
          'Add AWS authentication and the EC2 SSH key to Jenkins credentials. Replace the repository URI and host address in the Jenkinsfile with parameters or environment-specific configuration.',
      },
      {
        title: 'Run and inspect the pipeline',
        detail:
          'Trigger a build, confirm the immutable image in ECR, test the EC2 endpoint, and destroy the disposable infrastructure after collecting logs.',
      },
    ],
    evidence: [
      {
        label: 'Delivery pipeline',
        path: 'Jenkinsfile',
        summary: 'Docker build, ECR publication, EC2 SSH deployment, and cleanup.',
        url: 'https://github.com/852hamza/node-web-app/blob/master/Jenkinsfile',
      },
      {
        label: 'AWS infrastructure',
        path: 'terraform/main.tf',
        summary: 'EC2 and security group resources for the application host.',
        url: 'https://github.com/852hamza/node-web-app/blob/master/terraform/main.tf',
      },
      {
        label: 'Configuration management',
        path: 'ansible/playbook.yml',
        summary: 'Host package and Docker deployment tasks.',
        url:
          'https://github.com/852hamza/node-web-app/blob/master/ansible/playbook.yml',
      },
      {
        label: 'Application container',
        path: 'node-js/Dockerfile',
        summary: 'Container definition for the attributed Node.js sample.',
        url:
          'https://github.com/852hamza/node-web-app/blob/master/node-js/Dockerfile',
      },
    ],
    auditFindings: [
      'The Jenkinsfile contains a fixed AWS account ID, region, and historical EC2 IP that must be parameterized before reuse.',
      'SSH disables host-key checking, and Terraform opens SSH and port 3000 to 0.0.0.0/0.',
      'Terraform declares access-key and secret-key variables; credentials should come from an AWS profile, OIDC, or an instance role.',
      'A fresh dependency install reported 23 package vulnerabilities, including three critical items, in the older sample application dependency tree.',
    ],
    nextImprovements: [
      'Use Jenkins parameters, AWS IAM roles, and SSM deployment instead of fixed identifiers and direct SSH.',
      'Publish commit-SHA image tags, deploy by digest, and retain a tested rollback image.',
      'Restrict security groups, add an Application Load Balancer with TLS, and keep EC2 in a private subnet.',
      'Upgrade or replace the old sample dependency tree, then add SAST, dependency, IaC, and container scans.',
    ],
    lastVerified: '25 Jul 2026',
  },
  {
    id: 3,
    slug: 'jenkins-django-notes-pipeline',
    title: 'Jenkins Pipeline for a Dockerized Django Notes Application',
    shortTitle: 'Jenkins Django Notes Pipeline',
    description:
      'A recorded Jenkins delivery workflow for a Django REST and React notes application, including Docker image creation, Docker Hub publication, Docker Compose deployment, and real pipeline debugging history.',
    category: 'devops',
    platform: 'Jenkins',
    status: 'Recorded execution',
    maturity: 'CI/CD learning project',
    outcome:
      'The repository includes a 90-second execution recording that shows failed deploy attempts, the Docker build log, a successful pipeline run, and the deployed notes interface.',
    image: '/images/github-projects/jenkins-notes/jenkins-stage-view.png',
    thumbnail: '/images/github-projects/jenkins-notes/thumbnail.webp',
    imageAlt: 'Recorded Jenkins stage view showing successful and failed pipeline runs',
    screenshots: [
      {
        src: '/images/github-projects/jenkins-notes/jenkins-stage-view.png',
        alt: 'Recorded Jenkins stage view showing successful and failed pipeline runs',
        caption:
          'Frame from the repository screencast showing checkout, clone, build, Docker Hub, and deploy stages with both failure and recovery history.',
        evidenceUrl:
          'https://github.com/852hamza/jenkins-Declarative-Pipeline-note-app/blob/main/Screencast-from-2023-07-22-22-22-27.mp4',
      },
      {
        src: '/images/github-projects/jenkins-notes/docker-build-log.png',
        alt: 'Recorded Jenkins console output showing the Docker image build',
        caption:
          'Jenkins console output from the repository recording, including the seven Docker build steps for the Django image.',
        evidenceUrl:
          'https://github.com/852hamza/jenkins-Declarative-Pipeline-note-app/blob/main/Screencast-from-2023-07-22-22-22-27.mp4',
      },
      {
        src: '/images/github-projects/jenkins-notes/deployed-notes-app.png',
        alt: 'Deployed My Notes application running on an AWS EC2 address',
        caption:
          'Deployed notes interface shown at the end of the repository screencast on the EC2 application endpoint.',
        evidenceUrl:
          'https://github.com/852hamza/jenkins-Declarative-Pipeline-note-app/blob/main/Screencast-from-2023-07-22-22-22-27.mp4',
      },
    ],
    technologies: [
      'Jenkins',
      'Docker',
      'Docker Hub',
      'Docker Compose',
      'Django',
      'Django REST Framework',
      'React',
      'SQLite',
      'AWS EC2',
    ],
    focusAreas: ['CI/CD', 'Containers', 'Applications'],
    githubLink:
      'https://github.com/852hamza/jenkins-Declarative-Pipeline-note-app',
    forkLink:
      'https://github.com/852hamza/jenkins-Declarative-Pipeline-note-app/fork',
    sourceNote:
      'The gallery frames come directly from the MP4 execution recording committed to the public repository. They show the actual Jenkins run history and deployed application rather than a recreated mockup.',
    repositoryFacts: [
      {
        label: 'Repository',
        value: '852hamza/jenkins-Declarative-Pipeline-note-app',
      },
      { label: 'Default branch', value: 'main' },
      { label: 'GitHub language', value: 'JavaScript' },
      { label: 'Last repository push', value: '26 Jul 2023' },
      { label: 'License', value: 'Apache-2.0' },
      { label: 'Execution evidence', value: '90-second repository screencast' },
    ],
    architecture: [
      'GitHub repository',
      'Jenkins',
      'Docker build',
      'Docker Hub',
      'Docker Compose',
      'Django API and notes UI',
    ],
    implemented: [
      'Declarative Jenkins stages for clone, Docker build, Docker Hub push, and Compose deployment',
      'Django application with a Note model and Django REST Framework API endpoints',
      'React notes client with list, detail, create, update, and delete views',
      'SQLite development database and Docker-based backend runtime',
      'Committed screen recording of pipeline troubleshooting and the deployed application',
    ],
    runSteps: [
      {
        title: 'Clone and prepare Python',
        detail:
          'Create an isolated environment and install the backend requirements from the repository.',
        command:
          'git clone https://github.com/852hamza/jenkins-Declarative-Pipeline-note-app.git\ncd jenkins-Declarative-Pipeline-note-app\npython3 -m venv .venv\nsource .venv/bin/activate\npip install -r requirements.txt',
      },
      {
        title: 'Run the Django backend',
        detail:
          'Apply migrations, run the Django checks, and start the API on port 8000.',
        command:
          'python manage.py migrate\npython manage.py check\npython manage.py runserver 0.0.0.0:8000',
      },
      {
        title: 'Run the React client',
        detail:
          'Install the frontend lockfile and start the React development client in a second terminal.',
        command: 'cd mynotes\nnpm install\nnpm start',
      },
      {
        title: 'Verify the container',
        detail:
          'Build the same backend image used by Jenkins and confirm it starts before adding CI credentials.',
        command:
          'docker build -t my-note-app .\ndocker run --rm -p 8000:8000 my-note-app',
      },
      {
        title: 'Configure Jenkins',
        detail:
          'Install Docker on the Jenkins agent, add a username/password credential with ID dockerHub, and create a Pipeline job from the repository Jenkinsfile.',
      },
      {
        title: 'Run and debug the stages',
        detail:
          'Trigger the pipeline, inspect the stage view and console output, verify the Docker Hub tag, and test the Compose endpoint. Use the committed screencast as the expected evidence format.',
      },
    ],
    evidence: [
      {
        label: 'Jenkins definition',
        path: 'Jenkinsfile',
        summary: 'Clone, build, publish, and Compose deploy stages.',
        url:
          'https://github.com/852hamza/jenkins-Declarative-Pipeline-note-app/blob/main/Jenkinsfile',
      },
      {
        label: 'Container image',
        path: 'Dockerfile',
        summary: 'Python 3.9 image that installs backend requirements and runs Django.',
        url:
          'https://github.com/852hamza/jenkins-Declarative-Pipeline-note-app/blob/main/Dockerfile',
      },
      {
        label: 'Runtime deployment',
        path: 'docker-compose.yml',
        summary: 'Published image and port 8000 mapping used by the deploy stage.',
        url:
          'https://github.com/852hamza/jenkins-Declarative-Pipeline-note-app/blob/main/docker-compose.yml',
      },
      {
        label: 'Recorded run',
        path: 'Screencast-from-2023-07-22-22-22-27.mp4',
        summary: 'Pipeline stage history, Docker build output, and deployed notes UI.',
        url:
          'https://github.com/852hamza/jenkins-Declarative-Pipeline-note-app/blob/main/Screencast-from-2023-07-22-22-22-27.mp4',
      },
    ],
    auditFindings: [
      'The Jenkinsfile passes the Docker Hub password with docker login -p, which can expose credentials in process arguments or logs.',
      'The pipeline publishes and deploys the mutable latest tag, so a release cannot be tied reliably to one commit.',
      'The container starts Django runserver, which is a development server and should not be used as the production process.',
      'The recorded stage view is valuable evidence because it includes failed deployments as well as a successful run; the repository does not hide the debugging history.',
    ],
    nextImprovements: [
      'Use docker login --password-stdin, scoped credentials, and Jenkins credential masking.',
      'Add backend and frontend test stages, dependency scanning, image scanning, and a smoke test before deployment.',
      'Tag images with the Git commit, deploy by immutable tag, and implement an explicit rollback stage.',
      'Run Django with Gunicorn behind Nginx and externalize the database, secret key, allowed hosts, and static files.',
    ],
    lastVerified: '25 Jul 2026',
  },
  {
    id: 4,
    slug: 'django-inventory-management-system',
    title: 'Django Inventory and Employee Asset Management System',
    shortTitle: 'Django Inventory System',
    description:
      'A Django and SQLite application for teams, employees, products, and employee-product assignments, with CRUD views, search, inventory totals, and a dashboard chart.',
    category: 'devops',
    platform: 'Django',
    status: 'Working repository',
    maturity: 'Application prototype',
    outcome:
      'The repository contains the full Django data model, templates, forms, views, SQLite database, and original application screenshots for an inventory assignment workflow.',
    image: '/images/github-projects/django-inventory/dashboard.png',
    thumbnail: '/images/github-projects/django-inventory/thumbnail.webp',
    imageAlt: 'Inventory Management System dashboard with employee, product, and assignment chart',
    screenshots: [
      {
        src: '/images/github-projects/django-inventory/dashboard.png',
        alt: 'Inventory Management System dashboard with employee, product, and assignment chart',
        caption:
          'Original repository screenshot of the IMS dashboard and entity count chart running on localhost.',
        evidenceUrl:
          'https://github.com/852hamza/django_api_IMS/blob/master/Images/Screenshot%20from%202023-05-28%2020-45-50.png',
      },
      {
        src: '/images/github-projects/django-inventory/assignments.png',
        alt: 'Inventory Management System product list with stock and assigned quantities',
        caption:
          'Original repository screenshot of the product list, total inventory, assigned quantity, and CRUD controls.',
        evidenceUrl:
          'https://github.com/852hamza/django_api_IMS/blob/master/Images/Screenshot%20from%202023-05-28%2020-49-32.png',
      },
      {
        src: '/images/github-projects/django-inventory/employee-detail.png',
        alt: 'Inventory Management System employee product assignment list',
        caption:
          'Original repository screenshot of employee-to-product assignments with quantity, issue date, status, and actions.',
        evidenceUrl:
          'https://github.com/852hamza/django_api_IMS/blob/master/Images/Screenshot%20from%202023-05-28%2020-49-36.png',
      },
      {
        src: '/images/github-projects/django-inventory/product-detail.png',
        alt: 'Inventory Management System team list',
        caption:
          'Original repository screenshot of team records and CRUD controls.',
        evidenceUrl:
          'https://github.com/852hamza/django_api_IMS/blob/master/Images/Screenshot%20from%202023-05-28%2020-49-41.png',
      },
    ],
    technologies: [
      'Python',
      'Django',
      'SQLite',
      'Django ORM',
      'HTML',
      'CSS',
      'JavaScript',
      'Chart.js',
    ],
    focusAreas: ['Applications', 'Databases'],
    githubLink: 'https://github.com/852hamza/django_api_IMS',
    forkLink: 'https://github.com/852hamza/django_api_IMS/fork',
    sourceNote:
      'The screenshots were committed with the application in May 2023. A screenshot that exposed a phone number and email is intentionally excluded from this portfolio gallery.',
    repositoryFacts: [
      { label: 'Repository', value: '852hamza/django_api_IMS' },
      { label: 'Default branch', value: 'master' },
      { label: 'Backend', value: 'Python and Django' },
      { label: 'Database', value: 'SQLite development database' },
      { label: 'Last repository push', value: '28 May 2023' },
      { label: 'Evidence', value: '4 privacy-safe repository screenshots' },
    ],
    architecture: [
      'Django URL routes',
      'Class and function views',
      'Forms and validation',
      'Django ORM models',
      'SQLite',
      'Server-rendered templates',
    ],
    implemented: [
      'Team, EmployeeDetail, Product, and EmployeeProduct relational models',
      'Foreign-key relationships between employees, teams, products, and assignments',
      'Create, read, update, and delete interfaces for the main entities',
      'Inventory and assignment quantity summaries on the product list',
      'Search endpoints and dashboard visualization of entity totals',
      'Original execution screenshots covering dashboard, products, assignments, and teams',
    ],
    runSteps: [
      {
        title: 'Clone the application',
        detail:
          'Clone the public repository. Do not use the committed env directory; create a clean virtual environment.',
        command:
          'git clone https://github.com/852hamza/django_api_IMS.git\ncd django_api_IMS\npython3 -m venv .venv\nsource .venv/bin/activate',
      },
      {
        title: 'Install a clean dependency set',
        detail:
          'The repository has no requirements file. Install Django and the autocomplete package imported by the project, then create a pinned requirements file for future runs.',
        command:
          'pip install "Django>=4.1,<5" django-autocomplete-light\npip freeze > requirements.txt',
      },
      {
        title: 'Check configuration',
        detail:
          'Move SECRET_KEY and DEBUG to environment variables before any shared deployment. Local development can continue with SQLite.',
      },
      {
        title: 'Apply the database schema',
        detail:
          'Run Django checks and migrations from the project directory.',
        command:
          'cd IMS_project\npython manage.py check\npython manage.py migrate',
      },
      {
        title: 'Run and verify the workflows',
        detail:
          'Start the server and exercise employee, product, assignment, team, search, and dashboard routes.',
        command: 'python manage.py runserver\n# Open http://127.0.0.1:8000',
      },
      {
        title: 'Prepare for deployment',
        detail:
          'Replace SQLite for concurrent use, add tests, static-file handling, a production WSGI server, and a repeatable container or platform deployment.',
      },
    ],
    evidence: [
      {
        label: 'Relational model',
        path: 'IMS_project/IMS_app/models.py',
        summary: 'Team, employee, product, and assignment entities with foreign keys.',
        url:
          'https://github.com/852hamza/django_api_IMS/blob/master/IMS_project/IMS_app/models.py',
      },
      {
        label: 'Application workflows',
        path: 'IMS_project/IMS_app/views.py',
        summary: 'CRUD, search, detail, and dashboard view logic.',
        url:
          'https://github.com/852hamza/django_api_IMS/blob/master/IMS_project/IMS_app/views.py',
      },
      {
        label: 'Django configuration',
        path: 'IMS_project/IMS_project/settings.py',
        summary: 'Installed apps, middleware, templates, and SQLite configuration.',
        url:
          'https://github.com/852hamza/django_api_IMS/blob/master/IMS_project/IMS_project/settings.py',
      },
      {
        label: 'Execution evidence',
        path: 'Images/',
        summary: 'Six original screenshots committed with the application.',
        url: 'https://github.com/852hamza/django_api_IMS/tree/master/Images',
      },
    ],
    auditFindings: [
      'The repository commits an entire Python virtual environment and a development SQLite database, which makes the repository large and non-portable.',
      'Django settings keep DEBUG enabled and a development SECRET_KEY in source.',
      'There is no README, dependency manifest, automated test suite, container definition, or CI workflow.',
      'One committed screenshot contains personal contact data and is excluded from this website.',
    ],
    nextImprovements: [
      'Remove the committed env directory, add a complete .gitignore, and pin dependencies in requirements.txt.',
      'Load SECRET_KEY, DEBUG, ALLOWED_HOSTS, and database credentials from environment variables.',
      'Add model, form, permission, and workflow tests plus a GitHub Actions quality gate.',
      'Containerize Gunicorn and migrate to PostgreSQL or AWS RDS with backup and restore documentation.',
    ],
    lastVerified: '25 Jul 2026',
  },
  {
    id: 5,
    slug: 'university-management-mariadb-schema',
    title: 'University Management Database in MariaDB',
    shortTitle: 'University Management Database',
    description:
      'A MariaDB and phpMyAdmin schema for academic calendars, students, teachers, subjects, attendance, marks, rooms, sessions, guardians, and user access, delivered as an importable SQL dump with an entity relationship diagram.',
    category: 'devops',
    platform: 'Database',
    status: 'Working repository',
    maturity: 'Relational database project',
    outcome:
      'The SQL dump defines 18 tables and 26 foreign-key relationships and includes sample data, indexes, auto-increment rules, and transaction boundaries.',
    image: '/images/github-projects/university-database/er-diagram.png',
    thumbnail: '/images/github-projects/university-database/thumbnail.webp',
    imageAlt: 'Entity relationship diagram for the university management database',
    screenshots: [
      {
        src: '/images/github-projects/university-database/er-diagram.png',
        alt: 'Entity relationship diagram for the university management database',
        caption:
          'Repository ER diagram showing the core academic, student, teacher, subject, room, attendance, and login relationships.',
        evidenceUrl:
          'https://github.com/852hamza/university_management_database/blob/main/images/Database_GUI_1.png',
      },
      {
        src: '/images/github-projects/university-database/tables.png',
        alt: 'phpMyAdmin view of all university management database tables',
        caption:
          'Repository screenshot of the imported table set in phpMyAdmin.',
        evidenceUrl:
          'https://github.com/852hamza/university_management_database/blob/main/images/database_all_tables.png',
      },
      {
        src: '/images/github-projects/university-database/sql-queries.png',
        alt: 'SQL command categories reference included with the database repository',
        caption:
          'SQL reference image committed with the project, covering DDL, DML, DCL, transaction control, and constraints.',
        evidenceUrl:
          'https://github.com/852hamza/university_management_database/blob/main/images/sql_command_used_in_database.png',
      },
    ],
    technologies: [
      'MariaDB',
      'MySQL',
      'SQL',
      'phpMyAdmin',
      'InnoDB',
      'Relational Modeling',
      'Foreign Keys',
    ],
    focusAreas: ['Databases'],
    githubLink:
      'https://github.com/852hamza/university_management_database',
    forkLink:
      'https://github.com/852hamza/university_management_database/fork',
    sourceNote:
      'The repository is a public, non-fork database project. Counts shown here were verified directly from university_management.sql rather than inferred from the screenshots.',
    repositoryFacts: [
      {
        label: 'Repository',
        value: '852hamza/university_management_database',
      },
      { label: 'Default branch', value: 'main' },
      { label: 'Dump target', value: 'MariaDB 10.4 / MySQL compatible' },
      { label: 'Schema size', value: '18 CREATE TABLE statements' },
      { label: 'Relationships', value: '26 foreign-key declarations' },
      { label: 'Last repository push', value: '12 Sep 2022' },
    ],
    architecture: [
      'Academic calendar',
      'Degree and sessions',
      'Students and guardians',
      'Teachers and subjects',
      'Schedules and rooms',
      'Attendance and marking',
    ],
    implemented: [
      'InnoDB table definitions for the academic and administration domains',
      'Primary keys, indexes, auto-increment rules, and foreign-key constraints',
      'Sample records for academic calendars, students, subjects, schedules, attendance, and marks',
      'Transaction wrapper and UTF-8 character-set setup in a phpMyAdmin-compatible dump',
      'Entity relationship and table inventory screenshots committed with the schema',
    ],
    runSteps: [
      {
        title: 'Clone and inspect the dump',
        detail:
          'Review the SQL before importing it. The dump was generated by phpMyAdmin 5.2 against MariaDB 10.4.',
        command:
          'git clone https://github.com/852hamza/university_management_database.git\ncd university_management_database\nless university_management.sql',
      },
      {
        title: 'Create an isolated database',
        detail:
          'Use a local or disposable MariaDB instance and create the database name referenced by the dump.',
        command:
          'mysql -u root -p -e "CREATE DATABASE sahara_medical_college CHARACTER SET utf8mb4;"',
      },
      {
        title: 'Import the schema and data',
        detail:
          'Import the SQL file into the isolated database. Do not point the command at an existing production database.',
        command:
          'mysql -u root -p sahara_medical_college < university_management.sql',
      },
      {
        title: 'Verify tables and constraints',
        detail:
          'Confirm the table count and inspect the foreign keys after import.',
        command:
          'mysql -u root -p -e "USE sahara_medical_college; SHOW TABLES;"\nmysql -u root -p -e "USE sahara_medical_college; SHOW CREATE TABLE student;"',
      },
      {
        title: 'Exercise relational queries',
        detail:
          'Test joins across students, degrees, subjects, schedules, attendance, and marking without modifying the original dump.',
      },
      {
        title: 'Version the next schema',
        detail:
          'Move future changes into ordered migrations, add seed fixtures with synthetic data, and validate upgrades in CI.',
      },
    ],
    evidence: [
      {
        label: 'Database definition',
        path: 'university_management.sql',
        summary: '18 table definitions, sample data, indexes, and 26 foreign keys.',
        url:
          'https://github.com/852hamza/university_management_database/blob/main/university_management.sql',
      },
      {
        label: 'Project notes',
        path: 'README.md',
        summary: 'Purpose, entities, keys, joins, views, and CRUD learning goals.',
        url:
          'https://github.com/852hamza/university_management_database/blob/main/README.md',
      },
      {
        label: 'Relationship diagram',
        path: 'images/Database_GUI_1.png',
        summary: 'Visual relationship map for the main tables.',
        url:
          'https://github.com/852hamza/university_management_database/blob/main/images/Database_GUI_1.png',
      },
    ],
    auditFindings: [
      'The repository is a single snapshot dump, so it has no ordered migration history or automated upgrade path.',
      'Several identifiers contain spelling inconsistencies, and some column types do not match their business meaning.',
      'Sample data is embedded in the schema dump; production-style fixtures should be synthetic and kept separate.',
      'There are no integrity tests, query tests, backup checks, or performance indexes documented for larger data volumes.',
    ],
    nextImprovements: [
      'Normalize names and data types through versioned, reversible migrations.',
      'Separate schema, seed data, and test fixtures and add a Docker Compose MariaDB development environment.',
      'Add schema validation and representative join tests in CI.',
      'Document backup, restore, least-privilege users, encryption, retention, and an AWS RDS migration path.',
    ],
    lastVerified: '25 Jul 2026',
  },
  {
    id: 6,
    slug: 'devops-portfolio-react-vercel',
    title: 'DevOps Portfolio Platform on React and Vercel',
    shortTitle: 'DevOps Portfolio Platform',
    description:
      'The public source and live deployment for this multi-page DevOps portfolio, built with React, TypeScript, Vite, Tailwind CSS, client-side routing, responsive navigation, project evidence, and route-level SEO.',
    category: 'devops',
    platform: 'Web',
    status: 'Live deployment',
    maturity: 'Active portfolio application',
    outcome:
      'The repository is deployed at hamzadevops.com and provides a production URL for the portfolio, skills, experience, projects, and contact workflow.',
    image: '/images/github-projects/devops-portfolio/live-home.png',
    thumbnail: '/images/github-projects/devops-portfolio/thumbnail.webp',
    imageAlt: 'Live hamzadevops.com home page',
    screenshots: [
      {
        src: '/images/github-projects/devops-portfolio/live-home.png',
        alt: 'Live hamzadevops.com home page',
        caption:
          'Public home page captured from hamzadevops.com on the verification date.',
        evidenceUrl: 'https://hamzadevops.com',
      },
      {
        src: '/images/github-projects/devops-portfolio/live-skills.png',
        alt: 'Live hamzadevops.com skills page',
        caption:
          'Public skills route captured from the deployed Vercel application.',
        evidenceUrl: 'https://hamzadevops.com/skills',
      },
      {
        src: '/images/github-projects/devops-portfolio/github-repository.png',
        alt: 'Public GitHub repository for the DevOps portfolio',
        caption:
          'Public TypeScript repository containing the React portfolio source.',
        evidenceUrl: 'https://github.com/852hamza/hamza-devops',
      },
    ],
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'React Router',
      'Framer Motion',
      'Vercel',
      'JSON-LD',
      'Responsive Design',
    ],
    focusAreas: ['Applications', 'Web Delivery'],
    githubLink: 'https://github.com/852hamza/hamza-devops',
    forkLink: 'https://github.com/852hamza/hamza-devops/fork',
    websiteLink: 'https://hamzadevops.com',
    sourceNote:
      'The source repository and canonical website are both public. The older Vercel URL stored in GitHub repository metadata is no longer active; hamzadevops.com is the verified production domain.',
    repositoryFacts: [
      { label: 'Repository', value: '852hamza/hamza-devops' },
      { label: 'Default branch', value: 'main' },
      { label: 'GitHub language', value: 'TypeScript' },
      { label: 'Last repository push', value: '17 Jun 2026' },
      { label: 'Hosting', value: 'Vercel with custom domain' },
      { label: 'Production check', value: 'HTTP 200 on 25 Jul 2026' },
    ],
    architecture: [
      'Vite build',
      'React application',
      'React Router routes',
      'Static assets',
      'Vercel SPA rewrite',
      'hamzadevops.com',
    ],
    implemented: [
      'Responsive React and TypeScript portfolio with reusable navigation, footer, SEO, and visual components',
      'Dedicated routes for home, about, skills, projects, contact, and project detail pages',
      'Vercel single-page application rewrite for direct route access',
      'Canonical metadata, Open Graph tags, Twitter cards, JSON-LD, robots.txt, and sitemap support',
      'Public custom-domain deployment with repository and live-site evidence',
    ],
    runSteps: [
      {
        title: 'Clone and install',
        detail:
          'Use the lockfile to install the exact frontend dependency graph.',
        command:
          'git clone https://github.com/852hamza/hamza-devops.git\ncd hamza-devops\nnpm install',
      },
      {
        title: 'Run the development server',
        detail:
          'Start Vite and inspect every route at desktop and mobile widths.',
        command: 'npm run dev',
      },
      {
        title: 'Create a production build',
        detail:
          'Type-check and bundle the application before deployment.',
        command: 'npm run build',
      },
      {
        title: 'Connect the GitHub repository to Vercel',
        detail:
          'Import the repository in Vercel, use the Vite preset, keep the build command as npm run build, and publish the dist directory.',
      },
      {
        title: 'Configure the custom domain',
        detail:
          'Add hamzadevops.com in Vercel, apply the requested DNS records, enforce HTTPS, and choose one canonical host.',
      },
      {
        title: 'Verify production',
        detail:
          'Open deep links directly, validate metadata and sitemap URLs, test the mobile menu, and confirm project detail routes return the SPA rather than a platform 404.',
      },
    ],
    evidence: [
      {
        label: 'Application routes',
        path: 'src/App.tsx',
        summary: 'Public routes, dynamic project paths, and not-found handling.',
        url: 'https://github.com/852hamza/hamza-devops/blob/main/src/App.tsx',
      },
      {
        label: 'Project source',
        path: 'src/',
        summary: 'React pages, components, data modules, hooks, and utilities.',
        url: 'https://github.com/852hamza/hamza-devops/tree/main/src',
      },
      {
        label: 'Deployment routing',
        path: 'vercel.json',
        summary: 'Vercel SPA rewrite for direct route navigation.',
        url: 'https://github.com/852hamza/hamza-devops/blob/main/vercel.json',
      },
      {
        label: 'Production website',
        path: 'hamzadevops.com',
        summary: 'Public deployment verified with an HTTP 200 response.',
        url: 'https://hamzadevops.com',
      },
    ],
    auditFindings: [
      'GitHub repository metadata still points to an obsolete Vercel deployment URL instead of the working custom domain.',
      'The application is client rendered, so search previews depend on correct route metadata and crawler JavaScript support.',
      'A portfolio repository benefits from automated build, route, accessibility, and screenshot checks before production promotion.',
    ],
    nextImprovements: [
      'Update the GitHub homepage field to hamzadevops.com and add a concise repository README with local and deployment instructions.',
      'Add GitHub Actions for type checking, production builds, route smoke tests, and dependency review.',
      'Generate a 1200 by 630 raster social image and verify Open Graph previews on the canonical domain.',
      'Add automated accessibility and mobile visual regression checks for the primary routes.',
    ],
    lastVerified: '25 Jul 2026',
  },
];
