import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, 
  Calendar, 
  Clock, 
  TrendingUp, 
  Search, 
  Tag,
  ArrowRight,
  Users,
  Eye,
  Heart,
  MessageCircle,
  Star,
  Filter,
  Grid3X3,
  List,
  Zap,
  Target,
  Award,
  Code,
  Database,
  Cloud,
  Shield
} from 'lucide-react';
import { ImageLightbox } from '../ImageLightbox';
import { 
  AnimatedBackground, 
  TechBadge, 
  LoadingSkeleton, 
  StatsCard, 
  InteractiveButton, 
  CategoryFilter, 
  ViewToggle, 
  EngagementMetrics,
  categoryColors
} from '../visual/VisualComponents';

interface BlogPost {
  id: number;
  title: string;
  category: keyof typeof categoryColors;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  readTime: string;
  date: string;
  featured: boolean;
  views: string;
  likes: string;
  comments: string;
  excerpt: string;
  tags: string[];
  heroImage?: string;
  screenshots?: string[];
  content: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "AKS Deployment with Azure DevOps, Docker, and Terraform",
    category: "DevOps",
    difficulty: "Intermediate",
    readTime: "8 min read",
    date: "2025-01-15",
    featured: true,
    views: "2.5k",
    likes: "156",
    comments: "23",
    excerpt: "A practical step-by-step guide for provisioning AKS infrastructure, building Docker images, and deploying microservices through Azure DevOps.",
    tags: ["Azure", "AKS", "Terraform", "Azure DevOps", "Kubernetes"],
    heroImage: "https://images.unsplash.com/photo-1667372335937-d03be6fb699e?auto=format&fit=crop&w=1200&q=80",
    screenshots: [
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=1200&q=80"
    ],
    content: `
# AKS Deployment with Azure DevOps, Docker, and Terraform

This guide shows the flow I use for Azure Kubernetes Service deployments: provision infrastructure with Terraform, push images to Azure Container Registry, and release workloads with Azure DevOps.

## Goal

- Create AKS infrastructure with repeatable Terraform code
- Build and push Docker images to Azure Container Registry
- Deploy manifests through a controlled Azure DevOps pipeline
- Add health checks, resource limits, and rollback safety

## Prerequisites

- Azure CLI configured
- Terraform installed
- kubectl installed
- Azure DevOps project
- Azure Container Registry

## Step 1: Terraform AKS Module

\`\`\`hcl
resource "azurerm_kubernetes_cluster" "main" {
  name                = "prod-aks"
  location            = var.location
  resource_group_name = azurerm_resource_group.main.name
  dns_prefix          = "prod-app"

  default_node_pool {
    name       = "system"
    node_count = 2
    vm_size    = "Standard_D2s_v3"
  }

  identity {
    type = "SystemAssigned"
  }
}
\`\`\`

## Step 2: Build and Push Image

\`\`\`bash
az acr login --name myregistry
docker build -t myregistry.azurecr.io/app:\${BUILD_BUILDID} .
docker push myregistry.azurecr.io/app:\${BUILD_BUILDID}
\`\`\`

## Step 3: Azure DevOps Deploy Stage

\`\`\`yaml
- stage: Deploy
  jobs:
    - job: aks_deploy
      steps:
        - task: KubernetesManifest@1
          inputs:
            action: deploy
            manifests: k8s/*.yaml
            containers: myregistry.azurecr.io/app:$(Build.BuildId)
\`\`\`

## Step 4: Validate Release

\`\`\`bash
kubectl get pods -n production
kubectl rollout status deployment/app -n production
kubectl logs deploy/app -n production --tail=100
\`\`\`

## Conclusion

This flow keeps infrastructure, images, and deployment steps traceable. Screenshots above are placeholders for pipeline, AKS, and monitoring views that can be replaced later.
    `
  },
  {
    id: 2,
    title: "Infrastructure as Code: Terraform Best Practices for AWS",
    category: "Cloud Infrastructure",
    difficulty: "Advanced",
    readTime: "12 min read",
    date: "2025-01-10",
    featured: false,
    views: "1.8k",
    likes: "98",
    comments: "15",
    excerpt: "Master Terraform infrastructure management with proven patterns, state management, and security practices for AWS deployments.",
    tags: ["Terraform", "AWS", "IaC", "Security", "Best Practices"],
    heroImage: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&w=1200&q=80",
    screenshots: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80"
    ],
    content: `
# Infrastructure as Code: Terraform Best Practices for AWS

Terraform has revolutionized how we manage infrastructure. This guide covers essential best practices for managing AWS resources with Terraform.

## Project Structure

Organize your Terraform code for maintainability and reusability:

\`\`\`
terraform/
├── modules/
│   ├── vpc/
│   ├── ecs/
│   └── rds/
├── environments/
│   ├── dev/
│   ├── staging/
│   └── prod/
└── shared/
    └── variables.tf
\`\`\`

## State Management

Use remote state storage to maintain state across team members:

\`\`\`hcl
terraform {
  backend "s3" {
    bucket = "my-terraform-state"
    key    = "infrastructure/terraform.tfstate"
    region = "us-west-2"
    
    dynamodb_table = "terraform-state-lock"
  }
}
\`\`\`

## Security Best Practices

1. Use separate AWS accounts for different environments
2. Implement least privilege IAM policies
3. Enable encryption at rest and in transit
4. Use Terraform variables for sensitive data
5. Implement state encryption

## Module Reusability

Create reusable modules that can be shared across projects:

\`\`\`hcl
module "vpc" {
  source = "./modules/vpc"
  
  environment = var.environment
  region      = var.region
  
  cidr_block = "10.0.0.0/16"
}
\`\`\`

## Conclusion

Following these best practices will help you maintain scalable, secure, and maintainable infrastructure with Terraform.
    `
  },
  {
    id: 3,
    title: "VPS and cPanel Hosting: Production Checklist for Client Sites",
    category: "DevOps",
    difficulty: "Beginner",
    readTime: "6 min read",
    date: "2025-01-05",
    featured: false,
    views: "3.2k",
    likes: "234",
    comments: "41",
    excerpt: "A practical checklist for VPS/cPanel hosting: DNS, SSL, backups, Nginx, security, monitoring, and handover basics.",
    tags: ["VPS", "cPanel", "Nginx", "SSL", "Hosting"],
    heroImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    screenshots: [
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1556075798-4825dfaaf498?auto=format&fit=crop&w=1200&q=80"
    ],
    content: `
# VPS and cPanel Hosting: Production Checklist for Client Sites

Many client projects still run on VPS or cPanel hosting. A good DevOps workflow makes those environments secure, observable, and easy to maintain.

## Step 1: Server Baseline

\`\`\`bash
sudo apt update && sudo apt upgrade -y
sudo timedatectl set-timezone Asia/Karachi
sudo ufw allow OpenSSH
sudo ufw enable
\`\`\`

## Step 2: Domain and SSL

- Point A record to the VPS public IP
- Configure cPanel or Nginx virtual host
- Enable SSL using AutoSSL or Certbot
- Force HTTPS redirects

\`\`\`bash
sudo certbot --nginx -d example.com -d www.example.com
\`\`\`

## Step 3: Backup and Monitoring

- Configure daily file/database backups
- Store backups outside the VPS
- Add uptime checks
- Monitor CPU, memory, disk, and HTTP errors

## Step 4: Handover

Document DNS records, SSL renewal method, backup schedule, admin URLs, support contacts, and rollback process.

## Conclusion

VPS and cPanel work is not just uploading files. A professional setup needs DNS, SSL, firewall, backups, monitoring, and clear client handover.
    `
  },
  {
    id: 4,
    title: "GKE Deployment with GitHub Actions and Cloud Functions",
    category: "Cloud Infrastructure",
    difficulty: "Intermediate",
    readTime: "10 min read",
    date: "2024-12-28",
    featured: true,
    views: "1.9k",
    likes: "127",
    comments: "19",
    excerpt: "Deploy containerized workloads to GKE, automate releases with GitHub Actions, and connect serverless jobs with Cloud Functions.",
    tags: ["GCP", "GKE", "GitHub Actions", "Cloud Functions", "Kubernetes"],
    heroImage: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=1200&q=80",
    screenshots: [
      "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1667372335962-5fd503a8ae5b?auto=format&fit=crop&w=1200&q=80"
    ],
    content: `
# GKE Deployment with GitHub Actions and Cloud Functions

This guide shows a practical GCP delivery path: container image build, GKE deployment, and serverless background work with Cloud Functions.

## Step 1: Authenticate GitHub Actions to GCP

\`\`\`yaml
- uses: google-github-actions/auth@v2
  with:
    credentials_json: $\{{ secrets.GCP_SA_KEY }}
\`\`\`

## Step 2: Build and Push Image

\`\`\`bash
docker build -t gcr.io/$PROJECT_ID/app:$GITHUB_SHA .
docker push gcr.io/$PROJECT_ID/app:$GITHUB_SHA
\`\`\`

## Step 3: Deploy to GKE

\`\`\`bash
gcloud container clusters get-credentials prod-gke --region us-central1
kubectl set image deployment/app app=gcr.io/$PROJECT_ID/app:$GITHUB_SHA
kubectl rollout status deployment/app
\`\`\`

## Step 4: Cloud Function Job

\`\`\`bash
gcloud functions deploy nightly-cleanup \\
  --runtime=nodejs20 \\
  --trigger-topic=cleanup-events \\
  --entry-point=handler
\`\`\`

## Conclusion

GKE handles long-running workloads while Cloud Functions handles event-driven jobs. GitHub Actions keeps the release path automated and repeatable.
    `
  }
];

const categories = ['All', 'DevOps', 'Cloud Infrastructure', 'Full-Stack'];

const EnhancedBlog: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<'date' | 'views' | 'likes'>('date');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [blogViews, setBlogViews] = useState<{[key: number]: number}>({});
  const [zoomImage, setZoomImage] = useState<{ src: string; alt: string; caption?: string } | null>(null);

  const filteredPosts = useMemo(() => {
    let filtered = blogPosts;

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(post => post.category === selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(post =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'views':
          return parseInt(b.views.replace('k', '000')) - parseInt(a.views.replace('k', '000'));
        case 'likes':
          return parseInt(b.likes) - parseInt(a.likes);
        default:
          return new Date(b.date).getTime() - new Date(a.date).getTime();
      }
    });

    return filtered;
  }, [selectedCategory, searchTerm, sortBy]);

  const featuredPosts = blogPosts.filter(post => post.featured);

  const handlePostClick = (post: BlogPost) => {
    setSelectedPost(post);
    // Simulate real-time view increment
    setBlogViews(prev => ({
      ...prev,
      [post.id]: (prev[post.id] || parseInt(post.views.replace('k', '000'))) + 1
    }));
  };

  const getPostViews = (post: BlogPost) => {
    const views = blogViews[post.id] || parseInt(post.views.replace('k', '000'));
    return views > 1000 ? `${(views / 1000).toFixed(1)}k` : views.toString();
  };

  const getTotalViews = () => {
    return blogPosts.reduce((total, post) => {
      return total + (blogViews[post.id] || parseInt(post.views.replace('k', '000')));
    }, 0);
  };

  const totalViews = getTotalViews();
  const totalViewsFormatted = totalViews > 1000 ? `${(totalViews / 1000).toFixed(1)}k` : totalViews.toString();
  const renderArticleContent = (content: string) => {
    const lines = content.trim().split('\n');
    const elements: React.ReactNode[] = [];
    let codeLines: string[] = [];
    let codeLanguage = '';
    let inCodeBlock = false;

    const flushCodeBlock = (index: number) => {
      if (!codeLines.length) return;
      elements.push(
        <div key={`code-${index}`} className="my-5 overflow-hidden rounded-lg border border-green-400/30 bg-black">
          <div className="flex items-center justify-between border-b border-green-400/20 bg-gray-950 px-4 py-2">
            <span className="font-mono text-xs uppercase tracking-wide text-green-400">{codeLanguage || 'snippet'}</span>
            <span className="font-mono text-xs text-gray-500">copy-ready</span>
          </div>
          <pre className="overflow-x-auto p-4 text-sm leading-relaxed">
            <code className="text-green-300">{codeLines.join('\n')}</code>
          </pre>
        </div>
      );
      codeLines = [];
      codeLanguage = '';
    };

    lines.forEach((line, index) => {
      if (line.startsWith('```')) {
        if (inCodeBlock) {
          flushCodeBlock(index);
          inCodeBlock = false;
        } else {
          inCodeBlock = true;
          codeLanguage = line.replace('```', '').trim();
        }
        return;
      }

      if (inCodeBlock) {
        codeLines.push(line);
        return;
      }

      if (line.startsWith('# ')) {
        elements.push(<h1 key={index} className="text-3xl font-bold text-green-400 mb-4">{line.substring(2)}</h1>);
      } else if (line.startsWith('## ')) {
        elements.push(<h2 key={index} className="text-2xl font-bold text-green-400 mb-3 mt-8">{line.substring(3)}</h2>);
      } else if (line.startsWith('### ')) {
        elements.push(<h3 key={index} className="text-xl font-bold text-green-400 mb-2 mt-5">{line.substring(4)}</h3>);
      } else if (line.startsWith('- ')) {
        elements.push(
          <div key={index} className="mb-2 flex gap-3 text-gray-300">
            <CheckIcon />
            <span>{line.substring(2)}</span>
          </div>
        );
      } else if (/^\d+\.\s/.test(line)) {
        elements.push(<p key={index} className="mb-2 text-gray-300 font-medium">{line}</p>);
      } else if (line.trim()) {
        elements.push(<p key={index} className="text-gray-300 leading-relaxed mb-4">{line}</p>);
      } else {
        elements.push(<div key={index} className="h-2" />);
      }
    });

    if (inCodeBlock) {
      flushCodeBlock(lines.length);
    }

    return elements;
  };

  const CheckIcon = () => (
    <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.6)]" />
  );

  return (
    <AnimatedBackground>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-green-400 to-green-300 bg-clip-text text-transparent">
            TECH_BLOG.EXE
          </h1>
          <p className="text-green-200 text-lg max-w-2xl mx-auto">
            Insights, tutorials, and best practices from the world of DevOps, Cloud Infrastructure, and Full-Stack Development
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          <StatsCard
            title="Total Articles"
            value="4"
            icon={<BookOpen className="w-6 h-6" />}
            color="completed"
          />
          <StatsCard
            title="Total Views"
            value={totalViewsFormatted}
            change="Real-time tracking"
            icon={<Eye className="w-6 h-6" />}
            color="completed"
            trend="up"
          />
          <StatsCard
            title="Engagement Rate"
            value="72%"
            change="Active readership"
            icon={<Heart className="w-6 h-6" />}
            color="completed"
            trend="up"
          />
          <StatsCard
            title="Avg. Read Time"
            value="8 min"
            change="Industry average: 7 min"
            icon={<Clock className="w-6 h-6" />}
            color="completed"
            trend="up"
          />
        </motion.div>

        {/* Featured Posts */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold mb-6 text-green-400 flex items-center gap-2">
            <Star className="w-6 h-6" />
            Featured Articles
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {featuredPosts.map((post) => (
              <motion.article
                key={post.id}
                whileHover={{ scale: 1.02 }}
                onClick={() => handlePostClick(post)}
                className="bg-gray-900/50 border border-gray-700 rounded-lg overflow-hidden cursor-pointer group"
              >
                {post.heroImage && (
                  <div className="aspect-video overflow-hidden">
                    <img src={post.heroImage} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <TechBadge name={post.category} category={post.category} size="sm" />
                    <span className="text-xs text-yellow-400 font-medium">⭐ Featured</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-400 mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <EngagementMetrics
                      views={getPostViews(post)}
                      likes={post.likes}
                      comments={post.comments}
                      featured={post.featured}
                    />
                    
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span>{post.readTime}</span>
                      <span>{new Date(post.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mt-4">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="px-2 py-1 bg-gray-800 text-green-400 text-xs rounded">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.section>

        {/* Filters and Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col md:flex-row gap-4 mb-8"
        >
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-400"
            />
          </div>
          
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
          
          <ViewToggle view={view} onViewChange={setView} />
          
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'date' | 'views' | 'likes')}
            className="px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-green-400"
          >
            <option value="date">Latest</option>
            <option value="views">Most Viewed</option>
            <option value="likes">Most Liked</option>
          </select>
        </motion.div>

        {/* Blog Posts Grid/List */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${selectedCategory}-${searchTerm}-${view}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={view === 'grid' 
              ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'space-y-6'
            }
          >
            {filteredPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                onClick={() => handlePostClick(post)}
                className="bg-gray-900/50 border border-gray-700 rounded-lg overflow-hidden cursor-pointer group hover:border-green-400 transition-all duration-300"
              >
                {post.heroImage && (
                  <div className="aspect-video overflow-hidden">
                    <img src={post.heroImage} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <TechBadge name={post.category} category={post.category} size="sm" />
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-1 text-xs rounded ${
                        post.difficulty === 'Beginner' ? 'bg-green-500/20 text-green-400' :
                        post.difficulty === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-red-500/20 text-red-400'
                      }`}>
                        {post.difficulty}
                      </span>
                      {post.featured && (
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      )}
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-green-400 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-400 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <EngagementMetrics
                    views={getPostViews(post)}
                    likes={post.likes}
                    comments={post.comments}
                    featured={post.featured}
                  />
                  
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-700">
                    <div className="flex flex-wrap gap-1">
                      {post.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="px-2 py-1 bg-gray-800 text-green-400 text-xs rounded">
                          #{tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <span>{post.readTime}</span>
                      <span>{new Date(post.date).toLocaleDateString()}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredPosts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <BookOpen className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-400 mb-2">No articles found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </motion.div>
        )}

        {/* Newsletter Signup */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 bg-gradient-to-r from-green-500/10 to-green-600/10 border border-green-400/30 rounded-lg p-8 text-center"
        >
          <h2 className="text-2xl font-bold text-green-400 mb-4">
            STAY_UPDATED.EXE
          </h2>
          <p className="text-green-200 mb-6 max-w-2xl mx-auto">
            Subscribe to get the latest DevOps insights, tutorials, and best practices delivered to your inbox.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-400"
            />
            <InteractiveButton variant="primary">
              Subscribe
            </InteractiveButton>
          </div>
          
          <p className="text-xs text-gray-400 mt-3">
            No spam, unsubscribe at any time.
          </p>
        </motion.section>

        {/* Blog Post Modal */}
        <AnimatePresence>
          {selectedPost && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedPost(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-gray-900 border border-gray-700 rounded-lg max-w-4xl max-h-[90vh] overflow-hidden"
              >
                <div className="p-6 border-b border-gray-700">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <TechBadge name={selectedPost.category} category={selectedPost.category} size="sm" />
                      <span className={`px-2 py-1 text-xs rounded ${
                        selectedPost.difficulty === 'Beginner' ? 'bg-green-500/20 text-green-400' :
                        selectedPost.difficulty === 'Intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-red-500/20 text-red-400'
                      }`}>
                        {selectedPost.difficulty}
                      </span>
                      {selectedPost.featured && (
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      )}
                    </div>
                    <button
                      onClick={() => setSelectedPost(null)}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
                    {selectedPost.title}
                  </h1>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(selectedPost.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{selectedPost.readTime}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      <span>{getPostViews(selectedPost)} views</span>
                    </div>
                  </div>
                </div>
                
                <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
                  {selectedPost.heroImage && (
                    <button
                      type="button"
                      onClick={() => setZoomImage({ src: selectedPost.heroImage!, alt: selectedPost.title, caption: selectedPost.title })}
                      className="mb-6 w-full overflow-hidden rounded-lg border border-gray-700"
                    >
                      <img src={selectedPost.heroImage} alt={selectedPost.title} className="w-full max-h-80 object-cover" />
                    </button>
                  )}
                  {selectedPost.screenshots && (
                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                      {selectedPost.screenshots.map((screenshot) => (
                        <button
                          key={screenshot}
                          type="button"
                          onClick={() => setZoomImage({ src: screenshot, alt: `${selectedPost.title} screenshot placeholder`, caption: selectedPost.title })}
                          className="text-left overflow-hidden rounded-lg border border-gray-700 bg-gray-950"
                        >
                          <img src={screenshot} alt={`${selectedPost.title} screenshot placeholder`} className="w-full aspect-video object-cover" />
                          <div className="px-3 py-2 text-xs text-gray-400 border-t border-gray-700">
                            Screenshot placeholder - replace with your real terminal, dashboard, or pipeline capture.
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                  <div className="prose prose-invert prose-green max-w-none">
                    {renderArticleContent(selectedPost.content)}
                  </div>
                  
                  <div className="mt-6 pt-6 border-t border-gray-700">
                    <div className="flex flex-wrap gap-2">
                      {selectedPost.tags.map((tag) => (
                        <span key={tag} className="px-3 py-1 bg-gray-800 text-green-400 text-sm rounded-full">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        {zoomImage && (
          <ImageLightbox
            src={zoomImage.src}
            alt={zoomImage.alt}
            caption={zoomImage.caption}
            onClose={() => setZoomImage(null)}
          />
        )}
      </div>
    </AnimatedBackground>
  );
};

export default EnhancedBlog;
