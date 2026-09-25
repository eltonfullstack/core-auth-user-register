variable "project_name" {
  type        = string
  description = "value of project name"
}

variable "account_id" {
  type        = string
  description = "value of account id"
}

variable "function_name" {
  description = "Nome da Lambda."
  type        = string
}

variable "cloudwatch_log_retention" {
  description = "Retenção dos logs da Lambda em dias."
  type        = number
}

/*variable "vpc_subnet_ids" {
    type = list(string)
    description = "value of vpc subnet ids"
}*/

/* variable "vpc_security_group_ids" {
    type = list(string)
    description = "value of vpc security group ids"
} */

variable "NODE_ENV" {
  type        = string
  description = "value of NODE_ENV"
}

variable "lambda_timeout" {
  type        = number
  description = "value of lambda timeout"
}

variable "lambda_memory_size" {
  type        = number
  description = "value of lambda memory size"
}