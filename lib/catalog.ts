import { AWSService } from "./types";

export const awsCatalog: AWSService[] = [
  // Compute
  {
    id: "ec2",
    name: "Amazon EC2",
    category: "compute",
    solves: ["Need full control over OS and software", "Running legacy applications", "Unpredictable computing needs requiring auto-scaling"],
    idealFor: ["SysAdmins", "Backend Developers building custom architectures", "Enterprises migrating on-prem VMs"],
    avoidIf: ["You want a fully managed serverless experience", "You don't want to manage OS patches"],
    description: "Secure and resizable compute capacity in the cloud, giving you full control over your virtual servers."
  },
  {
    id: "lambda",
    name: "AWS Lambda",
    category: "compute",
    solves: ["Event-driven computing", "Scaling automatically without managing servers", "Paying only for compute time used"],
    idealFor: ["Serverless Developers", "Event-driven Microservices", "Automated cron jobs"],
    avoidIf: ["Continuous long-running processes", "Heavy sustained CPU workloads"],
    description: "Run code without thinking about servers or clusters, paying only for exactly what you use."
  },
  {
    id: "lightsail",
    name: "Amazon Lightsail",
    category: "compute",
    solves: ["Need a simple VPS fast", "Predictable monthly pricing", "Hosting simple websites or blogs"],
    idealFor: ["Startups", "Freelancers", "Small Businesses"],
    avoidIf: ["Complex multi-tier architectures", "Highly scalable applications requiring fine-grained control"],
    description: "Easy-to-use virtual private servers with everything you need to build an application or website."
  },
  {
    id: "elastic-beanstalk",
    name: "AWS Elastic Beanstalk",
    category: "compute",
    solves: ["Deploying web apps without learning AWS infrastructure", "PaaS experience for deploying code"],
    idealFor: ["Web Developers", "Teams that want to push code and let AWS handle provisioning"],
    avoidIf: ["Container-heavy complex architectures", "Event-driven workloads"],
    description: "An easy-to-use service for deploying and scaling web applications and services."
  },
  {
    id: "ecs",
    name: "Amazon ECS",
    category: "compute",
    solves: ["Running Docker containers reliably", "Microservices orchestration"],
    idealFor: ["Container-native developers", "Teams looking for AWS-native container orchestration"],
    avoidIf: ["You prefer Kubernetes open-source ecosystems (use EKS instead)"],
    description: "Highly secure, reliable, and scalable container orchestration service."
  },
  {
    id: "fargate",
    name: "AWS Fargate",
    category: "compute",
    solves: ["Running containers without managing servers or clusters"],
    idealFor: ["Serverless container developers", "Teams that don't want to manage EC2 instances for ECS/EKS"],
    avoidIf: ["You need strict control over underlying host configurations"],
    description: "Serverless compute for containers, so you can focus on building applications."
  },

  // Storage
  {
    id: "s3",
    name: "Amazon S3",
    category: "storage",
    solves: ["Storing infinite files, images, and backups", "Hosting static websites"],
    idealFor: ["Literally everyone", "Data Lakes", "Static web hosting"],
    avoidIf: ["You need low-latency block storage for an OS (use EBS instead)"],
    description: "Object storage built to store and retrieve any amount of data from anywhere."
  },
  {
    id: "ebs",
    name: "Amazon EBS",
    category: "storage",
    solves: ["Attaching high-performance hard drives to EC2 instances", "Database storage"],
    idealFor: ["EC2 Users", "Databases deployed on VMs"],
    avoidIf: ["You need shared storage across hundreds of instances (use EFS instead)"],
    description: "Easy to use, high-performance block storage service designed for use with Amazon EC2."
  },
  {
    id: "glacier",
    name: "Amazon S3 Glacier",
    category: "storage",
    solves: ["Long-term data archiving", "Compliance data retention", "Cost-effective cold storage"],
    idealFor: ["Enterprise Data Teams", "Compliance Officers", "Backup Administrators"],
    avoidIf: ["You need immediate access to your data in milliseconds"],
    description: "Secure, durable, and extremely low-cost Amazon S3 storage classes for data archiving."
  },
  {
    id: "efs",
    name: "Amazon EFS",
    category: "storage",
    solves: ["Shared file systems across multiple Linux instances", "Lift-and-shift enterprise apps"],
    idealFor: ["Teams with shared file storage needs", "Content Management Systems (CMS)"],
    avoidIf: ["You are using Windows instances (use FSx instead)"],
    description: "Serverless, fully elastic file storage so that you can share file data without managing storage capacity and performance."
  },

  // Database
  {
    id: "rds",
    name: "Amazon RDS",
    category: "database",
    solves: ["Setting up relational databases easily", "Automated backups and patching"],
    idealFor: ["Traditional App Developers", "Teams migrating MySQL/PostgreSQL/SQL Server"],
    avoidIf: ["You have unstructured data", "You need infinite scale (consider Aurora or DynamoDB)"],
    description: "Set up, operate, and scale a relational database in the cloud with just a few clicks."
  },
  {
    id: "dynamodb",
    name: "Amazon DynamoDB",
    category: "database",
    solves: ["NoSQL database with single-digit millisecond latency", "Handling massive unpredictable traffic spikes"],
    idealFor: ["Serverless Developers", "Gaming companies", "High-traffic web apps"],
    avoidIf: ["You need complex SQL joins and multi-table transactions"],
    description: "Fast, flexible NoSQL database service for single-digit millisecond performance at any scale."
  },
  {
    id: "aurora",
    name: "Amazon Aurora",
    category: "database",
    solves: ["Enterprise-grade relational database performance at open-source costs", "High availability and global replication"],
    idealFor: ["SaaS companies", "Enterprise applications requiring extreme reliability"],
    avoidIf: ["Small hobby projects where cost is the only concern (use standard RDS or Lightsail instead)"],
    description: "MySQL and PostgreSQL-compatible relational database built for the cloud, with the performance and availability of commercial databases."
  },
  {
    id: "elasticache",
    name: "Amazon ElastiCache",
    category: "database",
    solves: ["Speeding up applications via in-memory caching", "Session management", "Leaderboards"],
    idealFor: ["High-performance applications", "Web apps with heavy database reads"],
    avoidIf: ["Primary permanent data storage"],
    description: "Fully managed, in-memory caching service supporting flexible, real-time use cases using Redis or Memcached."
  },
  {
    id: "redshift",
    name: "Amazon Redshift",
    category: "database",
    solves: ["Data warehousing", "Analyzing exabytes of data", "Complex OLAP queries"],
    idealFor: ["Data Analysts", "Business Intelligence teams"],
    avoidIf: ["Transactional OLTP database needs (use RDS/Aurora)"],
    description: "Fast, simple, cost-effective data warehousing service that makes it simple to analyze all your data."
  },

  // AI / ML
  {
    id: "sagemaker",
    name: "Amazon SageMaker",
    category: "ai_ml",
    solves: ["Building, training, and deploying custom ML models"],
    idealFor: ["Data Scientists", "Machine Learning Engineers"],
    avoidIf: ["You just want pre-trained AI APIs and don't want to train models yourself"],
    description: "Build, train, and deploy machine learning models for any use case with fully managed infrastructure, tools, and workflows."
  },
  {
    id: "bedrock",
    name: "Amazon Bedrock",
    category: "ai_ml",
    solves: ["Building Generative AI applications", "Accessing foundation models via API"],
    idealFor: ["Generative AI Developers", "Enterprises looking to integrate LLMs securely"],
    avoidIf: ["You need to heavily train a model from absolute scratch"],
    description: "The easiest way to build and scale generative AI applications with foundation models (FMs)."
  },
  {
    id: "rekognition",
    name: "Amazon Rekognition",
    category: "ai_ml",
    solves: ["Adding image and video analysis to applications", "Facial recognition", "Content moderation"],
    idealFor: ["App Developers needing instant computer vision capabilities"],
    avoidIf: ["You are dealing with sensitive data that requires custom on-premise vision models"],
    description: "Automate your image and video analysis with machine learning."
  },

  // Security
  {
    id: "iam",
    name: "AWS IAM",
    category: "security",
    solves: ["Managing access to AWS services and resources securely"],
    idealFor: ["Literally every AWS user", "Security Administrators"],
    avoidIf: [], // No one should avoid IAM
    description: "Securely manage access to services and resources."
  },
  {
    id: "cognito",
    name: "Amazon Cognito",
    category: "security",
    solves: ["Adding user sign-up, sign-in, and access control to web and mobile apps"],
    idealFor: ["App Developers", "Web developers needing quick auth"],
    avoidIf: ["You prefer Auth0, Clerk, or custom auth logic"],
    description: "Simple and secure user sign-up, sign-in, and access control."
  },
  {
    id: "shield",
    name: "AWS Shield",
    category: "security",
    solves: ["DDoS protection"],
    idealFor: ["Public-facing web applications", "Enterprise architectures"],
    avoidIf: ["Internal tools disconnected from the internet"],
    description: "Managed Distributed Denial of Service (DDoS) protection service."
  },
  {
    id: "waf",
    name: "AWS WAF",
    category: "security",
    solves: ["Protecting web apps from common exploits (SQL injection, XSS)"],
    idealFor: ["Security Engineers", "Web App Administrators"],
    avoidIf: ["Small internal non-critical apps"],
    description: "Protect your web applications from common web exploits."
  },

  // DevOps
  {
    id: "codepipeline",
    name: "AWS CodePipeline",
    category: "devops",
    solves: ["Automating release pipelines for fast and reliable updates"],
    idealFor: ["DevOps Engineers", "Agile teams"],
    avoidIf: ["You are heavily invested in GitHub Actions or GitLab CI/CD"],
    description: "Automate continuous delivery pipelines for fast and reliable updates."
  },
  {
    id: "amplify",
    name: "AWS Amplify",
    category: "devops",
    solves: ["Building full-stack web and mobile apps rapidly", "Hosting frontend apps"],
    idealFor: ["Frontend Developers", "Mobile Developers"],
    avoidIf: ["Complex microservices backends that require deep infrastructure control"],
    description: "Tools and services that enable front-end web and mobile developers to build full-stack applications on AWS."
  },

  // Analytics
  {
    id: "kinesis",
    name: "Amazon Kinesis",
    category: "analytics",
    solves: ["Processing streaming data in real-time"],
    idealFor: ["Data Engineers", "IoT platforms", "Real-time analytics dashboards"],
    avoidIf: ["Batch processing that runs once a day"],
    description: "Easily collect, process, and analyze video and data streams in real time."
  }
];
