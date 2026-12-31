var IntegrationFieldMappingUtils = Class.create();

IntegrationFieldMappingUtils.prototype = {
initialize: function() {},

getMappings: function(configId) {

var mappings = [];

var gr = new GlideRecord(
'x_78515_rest_int_0_integration_field_mapping'
);

gr.addQuery('integration_configuration', configId);
gr.addQuery('active', true);
gr.orderBy('sys_created_on');
gr.query();

while (gr.next()) {

mappings.push({
source_field: gr.getValue('source_field'),
target_field: gr.getValue('target_field'),
target_table: gr.getValue('target_table'),
data_type: gr.getValue('data_type'),
mandatory: gr.getValue('mandatory'),
default_value: gr.getValue('default_value')
});
}

return mappings;
},

applyMappings: function(configId, sourceData) {

var mappings = this.getMappings(configId);
var targetData = {};

for (var i = 0; i < mappings.length; i++) {

var mapping = mappings[i];
var value = sourceData[mapping.source_field];

if (value === undefined || value === null || value === '') {

if (mapping.default_value) {
value = mapping.default_value;
} else if (mapping.mandatory == '1' || mapping.mandatory == 'true') {
throw new Error(
'Missing mandatory field: ' +
mapping.source_field
);
} else {
continue;
}
}

targetData[mapping.target_field] = value;
}

return targetData;
},
prepareOutboundPayload: function(configId, sourceData) {

var mappings = this.getMappings(configId);
var outboundData = {};

// Keep existing payload unchanged if no mappings exist
if (mappings.length === 0) {
return sourceData;
}

for (var i = 0; i < mappings.length; i++) {

var mapping = mappings[i];
var value = sourceData[mapping.source_field];

if (value === undefined || value === null || value === '') {

if (mapping.default_value) {
value = mapping.default_value;

} else if (
mapping.mandatory == '1' ||
mapping.mandatory == 'true'
) {
throw new Error(
'Missing mandatory field: ' +
mapping.source_field
);

} else {
continue;
}
}

// Preserve the API's expected JSON field names
outboundData[mapping.source_field] = value;
}

return outboundData;
},
type: 'IntegrationFieldMappingUtils'
};

   
