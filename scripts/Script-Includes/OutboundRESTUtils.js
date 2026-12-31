var OutboundRESTUtils = Class.create();
OutboundRESTUtils.prototype = {
    initialize: function() {
    },

	sendRequest: function(integrationCode, requestPayload) {

// Step 1: Retrieve integration configuration
var configUtil = new IntegrationConfigUtils();
var config = configUtil.getActiveByCode(integrationCode);

if (!config.success) {
return {
success: false,
message: config.message
};
}

// Step 2: Validate integration direction
if (config.direction != 'outbound' &&
config.direction != 'both') {

return {
success: false,
message: 'Configuration is not enabled for outbound requests.'
};
}

try {

	var mappingConfigGR = new GlideRecord('x_78515_rest_int_0_integration_configuration');

	mappingConfigGR.addQuery('integration_code', integrationCode);
	mappingConfigGR.setLimit(1);
	mappingConfigGR.query();

	if(!mappingConfigGR.next()) {
		throw new Error('Integration configuration not found for field mapping.');
	}
	var mappingUtil = new IntegrationFieldMappingUtils();

	var outboundPayload = mappingUtil.prepareOutboundPayload(
		mappingConfigGR.getUniqueValue(),
		requestPayload || {}
	);

// Step 3: Create REST request
if(!config.rest_message_name || !config.http_method_name) {
	throw new Error('REST Message configuration is missing. ');
}
var request = new sn_ws.RESTMessageV2(config.rest_message_name,config.http_method_name);

request.setEndpoint(config.endpoint_url);
request.setHttpMethod(config.http_method);

if (config.authentication_type == 'oauth2') {

var credentialGR = new GlideRecord(
'x_78515_rest_int_0_credential_profile'
);

if (!credentialGR.get(config.credential_profile)) {
throw new Error('OAuth Credential Profile not found.');
}

var oauthProfileId = credentialGR.getValue(
'oauth_entity_profile'
);

if (!oauthProfileId) {
throw new Error('OAuth Entity Profile is missing.');
}

request.setAuthenticationProfile(
'oauth2',
oauthProfileId
);
}


// Timeout is stored in seconds
request.setHttpTimeout(
parseInt(config.timeout, 10) * 1000
);

// Step 4: Set request headers
request.setRequestHeader(
'Accept',
'application/json'
);

request.setRequestHeader(
'Content-Type',
'application/json'
);

// Step 5: Add payload for applicable methods
if (requestPayload &&
config.http_method != 'GET' &&
config.http_method != 'DELETE') {

request.setRequestBody(
JSON.stringify(outboundPayload)
);
}

// Step 6: Execute REST request
var startTime = new Date().getTime();
var response = request.execute();


var endTime = new Date().getTime();
var executionTime = endTime - startTime; 
var statusCode = response.getStatusCode();
var responseBody = response.getBody();
var errorCategory = '';

if (statusCode >= 200 && statusCode < 300) {
errorCategory = 'Success';
} else if (statusCode == 400) {
errorCategory = 'Bad Request';
} else if (statusCode == 401) {
errorCategory = 'Unauthorized';
} else if (statusCode == 403) {
errorCategory = 'Forbidden';
} else if (statusCode == 404) {
errorCategory = 'Not Found';
} else if (statusCode == 409) {
errorCategory = 'Conflict';
} else if (statusCode >= 500) {
errorCategory = 'Server Error';
} else {
errorCategory = 'Other HTTP Error';
}
// Step 6A: Save outbound transaction in Integration Log

var configGR = new GlideRecord(
'x_78515_rest_int_0_integration_configuration'
);

configGR.addQuery('integration_code', integrationCode);
configGR.query();

var logGR = new GlideRecord(
'x_78515_rest_int_0_integration_log'
);

logGR.initialize();

if (configGR.next()) {
logGR.setValue(
'integration_configuration',
configGR.getUniqueValue()
);
}

logGR.setValue('transaction_id', gs.generateGUID());
logGR.setValue('direction', 'outbound');
logGR.setValue('request_payload', JSON.stringify(outboundPayload));
logGR.setValue('response_payload', responseBody);
logGR.setValue('http_status_code', statusCode);
logGR.setValue(
'transaction_status',
statusCode >= 200 && statusCode < 300 ? 'success' : 'failed'
);
logGR.setValue('error_message', response.getErrorMessage() || '');
logGR.setValue('error_category', errorCategory);
logGR.setValue('retry_count', 0);
logGR.setValue('execution_time', executionTime);

logGR.insert();

// Step 7: Return response details
return {
success: statusCode >= 200 && statusCode < 300,
integration_code: integrationCode,
http_status: statusCode,
response_body: responseBody,
error_message: response.getErrorMessage()
};

} catch (ex) {

	var errorCategory = 'Integration Error';

if (ex.message.indexOf('Missing mandatory field') >= 0) {
errorCategory = 'Bad Request';
}

var errorLog = new GlideRecord(
'x_78515_rest_int_0_integration_log'
);

errorLog.initialize();

var errorConfig = new GlideRecord(
'x_78515_rest_int_0_integration_configuration'
);

errorConfig.addQuery('integration_code', integrationCode);
errorConfig.setLimit(1);
errorConfig.query();

if (errorConfig.next()) {
errorLog.setValue(
'integration_configuration',
errorConfig.getUniqueValue()
);
}

errorLog.setValue('transaction_id', gs.generateGUID());
errorLog.setValue('direction', 'outbound');
errorLog.setValue('transaction_status', 'failed');
errorLog.setValue('error_message', ex.message);
errorLog.setValue('error_category', errorCategory);
errorLog.setValue('retry_count', 0);

errorLog.insert();

return {
success: false,
integration_code: integrationCode,
message: 'Outbound REST execution failed.',
error: ex.message
};
}
},

    type: 'OutboundRESTUtils'
};
