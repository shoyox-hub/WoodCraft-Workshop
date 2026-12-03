# Task 2 – Design Test Plan

Project WoodCraft Workshop  
Task Task 2 – Design  
Developer Hashir Ahmed

## 1. Purpose

This test plan checks whether the proposed game design is understandable, consistent with the learning goals, and prepared for common input errors.

These are design review tests. They do not mean the gameplay or input validation has already been implemented.

## 2. Test Cases

 Test ID  Test Scenario  Expected Result 
---------
 TC-01  Review the first two minutes of gameplay  The player can understand the initial objective and first activity. 
 TC-02  Check the six learning objectives  Each learning objective is represented in the proposed gameplay. 
 TC-03  Enter the correct measurement, 450  The measurement is accepted. 
 TC-04  Enter an incorrect measurement, 45  A clear correction message is displayed and the player can retry. 
 TC-05  Submit an empty measurement  The game requests a measurement. 
 TC-06  Enter letters, such as abc  The game explains that a number is required. 
 TC-07  Enter a negative measurement, such as -450  The game rejects the value and explains that negative measurements are not allowed. 
 TC-08  Check furniture data with missing dimensions or quantities  The design identifies the missing information instead of treating it as valid data. 
 TC-09  Review sample furniture prices and quantities  The sample data is presented clearly and consistently. 
 TC-10  Review the proposed gameplay flow  The activities follow a logical order from receiving an order to completing the furniture task. 

## 3. Failure Handling

Invalid measurements must never be accepted.

The proposed game should display a clear message for empty, non-numeric, negative, and incorrect positive values. The player must be able to correct the input without the game crashing.

Missing furniture information should also be identified before the player proceeds with the related activity.

## 4. Testing Status

All test cases are currently design review checks or planned gameplay tests.

Actual gameplay testing will take place after the relevant mechanics have been implemented.

---

End of Task 2 Test Plan