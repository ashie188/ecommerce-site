variable "aws_region" {
  default = "us-east-1"
}

variable "cluster_name" {
  default = "ecommerce-eks"
}

variable "kubernetes_version" {
  default = "1.37"
}

variable "jenkins_ip" {
  description = "Jenkins EC2 public IP"
  type        = string
}

