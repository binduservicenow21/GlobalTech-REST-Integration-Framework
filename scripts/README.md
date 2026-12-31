# ServiceNow Scripts
This folder contains sanitized code samples from the GlobalTech REST Integration Framework project.

# Script Components
 # IntegrationConfigUtils – Retrieves and validates active integration configurations.
 # OutboundRESTUtils – Executes outbound REST requests and processes responses.
 # IntegrationFieldMappingUtils – Applies dynamic field mappings and validates mandatory fields.
 # IntegrationRetryUtils – Manages retry queue creation and processing.
 # Inbound REST API – Receives employee data, validates requests, checks duplicates, and inserts records.
# Code Samples
  # Script Includes
   . Script-Includes/IntegrationConfigUtils.js
   . Script-Includes/OutboundRESTUtils.js
   . Script-Includes/IntegrationFieldMappingUtils.js
   . Script-Includes/IntegrationRetryUtils.js
# REST APIs
  . REST-APIs/EmployeeInboundAPI.js
  
These samples demonstrate configuration management, outbound REST communication, authentication, field mapping, retry processing, request validation, and employee record creation.

# Security Note
All code samples must be sanitized. No passwords, OAuth tokens, client secrets, private instance URLs, 
or sensitive configuration values are included.
