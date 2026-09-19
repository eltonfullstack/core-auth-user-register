variable "aws_region" {
  type        = string
  description = "AWS region"
  default     = "us-east-1"
}

variable "account_id" {
  type        = string
  description = "AWS account id"
}

variable "project_name" {
  type        = string
  description = "Project name"
  default     = "core-auth-user-register"
}

variable "gateway_stage_name" {
  type        = string
  description = "Gateway stage name"
  default     = "v1"
}

variable "gateway_http_method" {
  type        = string
  description = "Gateway http method"
  default     = "POST"
}

variable "api_gateway_throttling_burst_limit" {
  type        = number
  description = "Gateway throttling burst limit"
  default     = 5
}

variable "api_gateway_throttling_rate_limit" {
  type        = number
  description = "Gateway throttling rate limit"
  default     = 10
}

variable "NODE_ENV" {
  type        = string
  description = "NODE_ENV"
}

variable "lambda_timeout" {
  type        = number
  description = "Lambda timeout"
}

variable "lambda_memory_size" {
  type        = number
  description = "Lambda memory size"
}

variable "cloudwatch_log_retention" {
  type        = number
  description = "Cloudwatch log retention"
}

/* variable "vpce" {
    type = list(string)
    description = "value of vpce"
} */

/* variable "vpc_subnet_ids" {
    type = list(string)
    description = "value of vpc subnet ids"
} */

/* variable "vpc_security_group_id" {
    type = list(string)
    description = "value of vpc security group id"
} .....*/