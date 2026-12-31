var IntegrationConfigUtils = Class.create();
IntegrationConfigUtils.prototype = {
    initialize: function() {
    },
	// Retrieve an active integration using its unique code
getActiveByCode: function(integrationCode) {

if (!integrationCode) {
return {
	
success: false,
message: 'Integration code is required.'
};
}

var gr = new GlideRecord(
'x_78515_rest_int_0_integration_configuration'
);

gr.addQuery('integration_code', integrationCode);
gr.addQuery('active', true);
gr.setLimit(1);
gr.query();

if (!gr.next()) {
return {
success: false,
message: 'Active integration configuration not found.'
};
}

var validation = this.validateConfiguration(gr);

if (!validation.valid) {
return {
success: false,
message: 'Configuration validation failed.',
errors: validation.errors
};
}

return {
success: true,
sys_id: gr.getUniqueValue(),
integration_name: gr.getValue('integration_name'),
integration_code: gr.getValue('integration_code'),
endpoint_url: gr.getValue('endpoint_url'),
direction: gr.getValue('direction'),
http_method: gr.getValue('http_method'),
authentication_type: gr.getValue('authentication_type'),
credential_profile: gr.getValue('credential_profile'),
rest_message_name: gr.getValue('rest_message_name'),
	http_method_name: gr.getValue('http_method_name'),
timeout: gr.getValue('timeout'),
max_retry_attempts: gr.getValue('maximum_retry_attempts')
};
},

// Validate integration configuration
validateConfiguration: function(gr) {

var errors = [];

if (!gr.getValue('integration_name')) {
errors.push('Integration name is required.');
}

if (!gr.getValue('integration_code')) {
errors.push('Integration code is required.');
}

if (!gr.getValue('endpoint_url')) {
errors.push('Endpoint URL is required.');
} else {
var url = gr.getValue('endpoint_url');

if (!/^https?:\/\/.+/i.test(url)) {
errors.push('Endpoint must start with HTTP or HTTPS.');
}
}

if (!gr.getValue('direction')) {
errors.push('Integration direction is required.');
}

if (!gr.getValue('http_method')) {
errors.push('HTTP method is required.');
}

var authType = gr.getValue('authentication_type');
if (!authType) {
authType = 'none';
}

var timeout = parseInt(gr.getValue('timeout'), 10);

if (isNaN(timeout) || timeout <= 0) {
errors.push('Timeout must be greater than zero.');
}

var retries = parseInt(
gr.getValue('maximum_retry_attempts'), 10
);

if (isNaN(retries) || retries < 0) {
errors.push('Maximum retry attempts cannot be negative.');
}

return {
valid: errors.length === 0,
errors: errors
};
},


    type: 'IntegrationConfigUtils'
};
