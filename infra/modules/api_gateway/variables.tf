variable "gateway_name" {
  type = string
}

/* variable "vpce" {
    type = list(string)
} */

variable "stage_name" {
  type        = string
  description = "value of stage name"
}

variable "http_method" {
  type        = string
  description = "value of http method"
}

variable "throttling_burst_limit" {
  type        = number
  description = "value of throttling burst limit"
}

variable "throttling_rate_limit" {
  type        = number
  description = "value of throttling rate limit"
}

variable "lambda_invoke_arn" {
  type        = string
  description = "value of lambda invoke arn"
}