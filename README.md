# GlobalTech-REST-Integration-Framework
# Project Overview
The GlobalTech REST Integration Framework is a custom ServiceNow application designed to simplify, manage, 
monitor and automate REST API integrations between external systems and ServiceNow instances.

The framework supports inbound and outbound REST communication, authentication, dynamic field mapping, retry processing, error handling and 
centralized integration monitoring.

# Business Requirements
Organizations need a reliable integration framework to:

. Exchange data between multiple systems.
. Secure API communication.
. Validate and transform incoming and outgoing data.
. Handle API failures and retry unsuccessful transactions.
. Track integration performance.
. Monitor integration health through dashboards.
# Technology Stack
. ServiceNow Australia Release
. JavaScript
. GlideRecord
. Script Includes
. RESTMessageV2
. Scripted REST APIs
. Basic Authentication
. OAuth 2.0
. Platform Analytics
. GitHub
# Application Details
Item                                                     Details

Application                                     GlobalTech REST Integration Framework

Scope                                               x_78515_rest_int_0

Platform                                           ServiceNow

Integration type                             Inbound and Outbound REST

# Key Features
 # 1. Integration Configuration Engine
  . Centralized integration configuration.
  . Endpoint and HTTP method management.
  . Authentication configuration.
  . Timeout and retry settings.
  . Active integration validation.
# 2. Outbound REST Integration
  . RESTMessageV2 implementation.
  . GET and POST request handling.
  . Dynamic endpoint configuration.
  . Request and response processing.
# 3. Inbound REST Integration
  . Scripted REST API implementation.
  . Employee data validation.
  . Duplicate employee identification.
  . HTTP response handling.
# 4. Authentication
  . Basic Authentication.
  . OAuth 2.0 authentication.
  . Credential and authentication profile configuration.
# 5. Dynamic Field Mapping
  . Source-to-target field mapping.
  . Mandatory field validation.
  . Reusable mapping utilities.
# 6. Retry Mechanism
   . Retry queue implementation.
   . Retry count tracking.
   . Maximum retry attempts.
   . Retry status management.
   . Scheduled retry processing.
# 7. Error Handling and Logging
  Implemented HTTP response categorization:

# HTTP Status                                Error Category

201                                            Success

400                                             Bad Request

401                                            Unauthorized

403                                          Forbidden

404                                          Not Found

409                                           Conflict

500                                        Server Error

# Integration logs capture:

 . Transaction ID
  . Integration configuration
  . Request payload
  . Response payload
  . HTTP status code
  . Error message
  . Error category
  . Transaction status
  . Execution time
# 8. Integration Dashboard
Created a Platform Analytics dashboard with six visualizations:

 1. Total REST Transactions
 2. Successful REST Transactions
 3. Failed REST Transactions
  4. REST Integration Error Analysis
 5. Average REST Execution Time
 6. REST Integration Retry Analysis
# End-to-End Testing
Successfully tested OAuth-based employee integration between two ServiceNow PDI instances.

# Test scenario:

 1. Configure OAuth authentication.
 2. Prepare employee payload.
 3. Execute outbound REST request.
 4. Authenticate with the receiving ServiceNow instance.
 5. Validate employee information.
 6. Insert employee record.
 7. Receive HTTP 201 response.
 8. Verify employee record in the receiving instance.
 
 Additional HTTP error scenarios tested: 400, 401, 403, 404, 409 and 500.

# Skills Demonstrated
 1. ServiceNow Application Development
 2. JavaScript and GlideRecord
 3. Script Includes
 4. REST API Integration
 5. Scripted REST APIs
 6. OAuth 2.0
 7. Basic Authentication
 8. Integration Field Mapping
 9. Error Handling
 10. Retry Processing
 11. Platform Analytics
 12. Debugging and Troubleshooting

# Project Screenshots
  # Platform Analytics Dashboard
OAuth Outbound Integration – HTTP 201
Employee Record Received
 # Integration Logs
Screenshots demonstrating successful requests and error handling:

  . HTTP 201 – Success
  . HTTP 400 – Bad Request
  . HTTP 401 – Unauthorized
  . HTTP 403 – Forbidden
  . HTTP 404 – Not Found
  . HTTP 409 – Conflict
  . HTTP 500 – Server Error

 # Testing and Validation
   The framework was tested across authentication, REST communication, field mapping, retry processing, error handling, and      end-to-end employee data transfer.

# For detailed results, see:

 Test Cases
 Testing Summary

  # Solution Architecture
  The following diagram illustrates the GlobalTech REST Integration Framework architecture, including authentication,    outbound REST communication, field mapping, retry processing, integration logging, and analytics monitoring.
# Project Outcome
Developed and tested a reusable REST Integration Framework that supports secure inbound and outbound integrations, centralized transaction monitoring, 
dynamic field mapping, retry processing and error categorization.

# Author
ServiceNow Developer Portfolio Project

# Note: This repository should contain sanitized code samples and documentation. Do not upload credentials, access tokens, passwords or private instance information.




