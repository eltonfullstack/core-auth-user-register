resource "aws_api_gateway_rest_api" "api_gateway" {
    name = var.gateway_name
    endpoint_configuration {
        types = ["REGIONAL"]
        // vpc_endpoint_ids = var.vpce
    }
}

resource "aws_api_gateway_rest_api_policy" "api_gateway_policy" {
    rest_api_id = aws_api_gateway_rest_api.api_gateway.id
    policy = data.aws_iam_policy_document.api_gateway_policy_doc.json
    depends_on = [
        aws_api_gateway_rest_api.api_gateway,
        data.aws_iam_policy_document.api_gateway_policy_doc
    ]
}

resource "aws_api_gateway_method" "api_gateway_method" {
    rest_api_id = aws_api_gateway_rest_api.api_gateway.id
    resource_id = aws_api_gateway_rest_api.api_gateway.root_resource_id
    http_method = var.http_method
    authorization = "NONE"
    depends_on = [
        aws_api_gateway_rest_api.api_gateway,
    ]
}

resource "aws_api_gateway_integration" "api_gateway_integration" {
    rest_api_id = aws_api_gateway_rest_api.api_gateway.id
    resource_id = aws_api_gateway_rest_api.api_gateway.root_resource_id
    http_method = aws_api_gateway_method.api_gateway_method.http_method
    integration_http_method = "POST"
    type = "AWS_PROXY"
    uri = var.lambda_invoke_arn
    depends_on = [
        aws_api_gateway_rest_api.api_gateway,
        aws_api_gateway_method.api_gateway_method
    ]
}

resource "aws_api_gateway_deployment" "api_gateway_deployment" {
    rest_api_id = aws_api_gateway_rest_api.api_gateway.id
    lifecycle {
      create_before_destroy = true
    }

    triggers = {
        redeployment = sha1(jsonencode([
            data.aws_iam_policy_document.api_gateway_policy_doc.json,
            var.stage_name,
            var.http_method,
            var.lambda_invoke_arn
        ]))
    }

    depends_on = [
        aws_api_gateway_rest_api.api_gateway,
        aws_api_gateway_rest_api_policy.api_gateway_policy,
        aws_api_gateway_method.api_gateway_method,
        aws_api_gateway_integration.api_gateway_integration
    ]
}

resource "aws_api_gateway_stage" "api_gateway_stage" {
    stage_name = var.stage_name
    rest_api_id = aws_api_gateway_rest_api.api_gateway.id
    deployment_id = aws_api_gateway_deployment.api_gateway_deployment.id
    depends_on = [
        aws_api_gateway_rest_api.api_gateway,
        aws_api_gateway_deployment.api_gateway_deployment
    ]
}

resource "aws_api_gateway_method_settings" "api_gateway_method_settings" {
    rest_api_id = aws_api_gateway_rest_api.api_gateway.id
    stage_name = aws_api_gateway_stage.api_gateway_stage.stage_name
    method_path = "*/*"
    settings {
        logging_level = "INFO"
        data_trace_enabled = true
        metrics_enabled = true
        throttling_burst_limit = var.throttling_burst_limit
        throttling_rate_limit = var.throttling_rate_limit
    }

    depends_on = [
        aws_api_gateway_rest_api.api_gateway,
        aws_api_gateway_stage.api_gateway_stage
    ]
}