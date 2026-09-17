terraform {
  backend "s3" {
  }
}

provider "aws" {
  default_tags {
    tags = {
      checkin = "fullstack"
    }
  }
}

module "api_gateway" {
  source       = "./modules/api_gateway"
  gateway_name = var.project_name
  // vpce = var.vpce
  stage_name             = var.gateway_stage_name
  http_method            = var.gateway_http_method
  throttling_burst_limit = var.api_gateway_throttling_burst_limit
  throttling_rate_limit  = var.api_gateway_throttling_rate_limit
  lambda_invoke_arn      = module.lambda_core_user_register.lambda_invoke_arn
}

module "lambda_core_auth_user_register_event_source" {
  source                               = "./modules/lambda_core_auth_user_register_event_source"
  stage_name                           = var.gateway_stage_name
  http_method                          = var.gateway_http_method
  api_gateway_deployment_execution_arn = module.api_gateway.deployment_execution_arn
  lambda_function_name                 = module.lambda_core_user_register.lambda_function_name
  depends_on = [
    module.lambda_core_user_register
  ]
}

module "lambda_core_user_register" {
  source     = "./modules/lambda_core_auth_user_register"
  account_id = var.account_id
  // vpc_subnet_ids = var.vpc_subnet_ids
  // vpc_security_group_id = var.vpc_security_group_id
  cloudwatch_log_retention = var.cloudwatch_log_retention
  lambda_timeout           = var.lambda_timeout
  project_name             = var.project_name
  NODE_ENV                 = var.NODE_ENV
  lambda_memory_size       = var.lambda_memory_size
}

module "github_actions_core_auth_user_register" {
  source = "./modules/oidc"
  role_name         = "github-actions-core-auth-user-register"
  github_repository = "eltonfullstack/core-auth-user-register"
  github_oidc_sub = "repo:eltonfullstack@49503437/core-auth-user-register@1338921593:ref:refs/heads/develop"
  tags = {
    Environment = "global"
  }
}

/* module "api_mapping" {
    source = "./modules/api_mapping"
    api_gateway_id = module.api_gateway.gateway_id
    stage_name = var.gateway_stage_name
    depends_on = [
        module.api_gateway
    ]
} verificar isso depois...*/