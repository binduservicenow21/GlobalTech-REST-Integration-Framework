var IntegrationRetryUtils = Class.create();
IntegrationRetryUtils.prototype = {
    initialize: function() {
    },




createRetry: function(configId, payload, errorMessage, maxAttempts) {

var retry = new GlideRecord(
'x_78515_rest_int_0_integration_retry_queue'
);

retry.initialize();

retry.setValue('integration_configuration', configId);
retry.setValue('request_payload', JSON.stringify(payload));
retry.setValue('retry_count', 0);

retry.setValue('maximum_attempts', parseInt(maxAttempts, 10));

retry.setValue('retry_status', 'pending');

retry.setValue('error_message', errorMessage);

var nextRetry = new GlideDateTime();
nextRetry.addSeconds(60);

retry.setValue('next_retry_time', nextRetry);

var recordId = retry.insert();

gs.info('Retry record ID: ' + recordId);
gs.info('Saved status: ' + retry.getValue('retry_status'));
gs.info('Saved max attempts: ' + retry.getValue('maximum_attempts'));

return recordId;
},


    type: 'IntegrationRetryUtils'
};
