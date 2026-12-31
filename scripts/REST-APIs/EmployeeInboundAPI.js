(function process(/*RESTAPIRequest*/ request, /*RESTAPIResponse*/ response) {

    var startTime = new Date().getTime();
var transactionId = gs.generateGUID();
var integrationCode = 'EMP_IN_001';

var payload = request.body.data;

function writeIntegrationLog(statusCode, responseBody, errorMessage) {
try {
var config = new GlideRecord(
'x_78515_rest_int_0_integration_configuration'
);

config.addQuery('integration_code', integrationCode);
config.query();

var configSysId = '';
if (config.next()) {
configSysId = config.getUniqueValue();
}

var log = new GlideRecord(
'x_78515_rest_int_0_integration_log'
);

log.initialize();
log.setValue('direction', 'inbound');
log.setValue('transaction_id', transactionId);
log.setValue('http_status_code', statusCode);
log.setValue(
'transaction_status',
(statusCode >= 200 && statusCode < 300)
? 'success' : 'failed'
);
log.setValue('retry_count', 0);
log.setValue(
'execution_time',
new Date().getTime() - startTime
);
log.setValue(
'request_payload',
JSON.stringify(payload || {})
);
log.setValue(
'response_payload',
JSON.stringify(responseBody)
);
log.setValue('error_message', errorMessage || '');

if (configSysId) {
log.setValue(
'integration_configuration',
configSysId
);
}

log.insert();

} catch (logError) {
gs.error(
'Inbound integration logging failed. Transaction: ' +
transactionId
);
}
}

function sendResponse(statusCode, body, errorMessage) {
response.setStatus(statusCode);
response.setBody(body);

writeIntegrationLog(
statusCode,
body,
errorMessage
);
}

try {

// Validate required fields
if (!payload ||
!payload.employee_id ||
!payload.first_name ||
!payload.last_name ||
!payload.email ||
!payload.department) {

sendResponse(400, {
success: false,
message: 'Missing required employee fields',
transaction_id: transactionId
}, 'Missing required employee fields');

return;
}

// Validate email
var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailRegex.test(payload.email)) {

sendResponse(400, {
success: false,
message: 'Invalid email address',
transaction_id: transactionId
}, 'Invalid email address');

return;
}

// Check duplicate employee ID
var emp = new GlideRecord(
'x_78515_rest_int_0_employee'
);

emp.addQuery('employee_id', payload.employee_id);
emp.query();

if (emp.next()) {

sendResponse(409, {
success: false,
message: 'Employee ID already exists',
transaction_id: transactionId
}, 'Duplicate employee ID');

return;
}

// Create employee
emp.initialize();
emp.setValue('employee_id', payload.employee_id);
emp.setValue('first_name', payload.first_name);
emp.setValue('last_name', payload.last_name);
emp.setValue('email', payload.email);
emp.setValue('department', payload.department);
emp.setValue('active', true);

var employeeSysId = emp.insert();

if (!employeeSysId) {
throw 'Employee record insertion failed';
}

sendResponse(201, {
success: true,
message: 'Employee created successfully',
employee_id: payload.employee_id,
employee_sys_id: employeeSysId,
transaction_id: transactionId
}, '');

} catch (ex) {

gs.error(
'Inbound Employee API failed. Transaction: ' +
transactionId
);

sendResponse(500, {
success: false,
message: 'Internal server error',
transaction_id: transactionId
}, 'Internal server error');

}
})(request, response);
