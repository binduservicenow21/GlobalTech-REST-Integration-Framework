# GlobalTech REST Integration Framework – Test Cases
 # 1. Authentication Testing

   # Test                                       Expected Result                   Status

Basic Authentication                       Successful authentication              Passed

OAuth 2.0                                  Successful token authentication         Passed

# 2. Outbound REST Testing

#  Test                                         Expected HTTP Status                  Status

Employee creation                                    201                               Passed

Duplicate employee                                   409                                Passed

# 3. HTTP Error Handling
 
 # Scenario                                         HTTP Status                       Error Category                            Status

Bad Request                                         400                               Bad Request                               Passed

Unauthorized                                        401                                Unauthorized                              Passed

Forbidden                                           403                                  Forbidden                                 Passed

Not Found                                           404                                 Not Found                                  Passed

Conflict                                            409                                 Conflict                                   Passed

Server Error                                        500                                 Server Error                               Passed

# 4. Field Mapping Testing
Verified employee field mappings:

 . employee_id → u_employee_id
 . employee_name → u_employee_name
 . email → u_email
 . department → u_department
Mandatory field validation was tested.

# 5. Retry Mechanism Testing
Verified:

. Retry queue record creation.
. Retry count updates.
. Pending and scheduled retry processing.
. Successful retry completion.
. Failed retry handling.
# 6. Integration Logging Testing
Verified:

 . HTTP status code.
 . Transaction status.
 . Error category.
 . Error message.
 . Execution time.
 . Request and response payloads.
# 7. End-to-End Testing
Successfully transmitted employee information from the first ServiceNow PDI to the second ServiceNow PDI using OAuth 2.0.

 # Successful response: HTTP 201.

 # Receiving table: u_employee.

 # Result: Employee record successfully created and verified in the receiving instance.

