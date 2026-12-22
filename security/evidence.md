# Module 6: Secure the Office

**Project:** TechNova Secure Solutions  
**Module:** 6 – Secure the Office  
**Completed by:** Fatima Malik
**Date:** 20,dec 2026

## 1. Creating a Standard User

**Objective:** Create a standard Windows user named `opsuser`.

**Command used:**
```powershell
net user opsuser * /add
```

**Verification command:**
```powershell
net localgroup Administrators
```

**Result:**

The standard user account named `opsuser` was successfully created in Windows. The account was verified using the `net user` command. The Administrators group was checked using `net localgroup Administrators`. The `opsuser` account was not listed in the Administrators group, confirming that it is a standard user account.

**Screenshot:** ![screenshot](<../screenshot/Screenshot 2026-12-20 151640.png>)


## 2. Password Policy Configuration

**Objective:** Configure the password policy.

**Commands used:**
```powershell
net accounts
net accounts /minpwlen:8
net accounts /maxpwage:90
net accounts
```

**Additional setting:**  
Password complexity was enabled through Local Security Policy, if available.

**Result:** 

The password policy was configured successfully. The minimum password length was set to 8 characters, and the maximum password age was set to 90 days. Password complexity was enabled through Local Security Policy, where this setting was available. The `net accounts` command was used to verify the password policy settings.

**Screenshots:**
![screenshot](<../screenshot/Screenshot 2026-12-20 151829.png>)
![screenshot](<../screenshot/Screenshot 2026-12-20 152115.png>)
---

## 3. Windows Firewall Configuration

**Objective:** Apply firewall rules to improve office security.

**Rules configured:**
- Block the suspicious IP selected from Module 5.
- Block inbound TCP port 23.

**Commands used:**
```powershell
netsh advfirewall firewall show rule name="Block 203.0.113.10"
netsh advfirewall firewall show rule name="Block-TCP-23-In "
```
  
**Result:**

Windows Defender Firewall rules were configured to block the suspicious IP address identified in Module 5 and block inbound TCP traffic on port 23. The firewall rules were checked using the `netsh advfirewall firewall show rule` command. This helps protect the computer against unwanted network connections.

**Screenshots:**
![screenshot](<../screenshot/Screenshot 2026-12-20 153432.png>)

---

## 4. Creating and Sharing the Folder

**Objective:** Create a shared folder with appropriate permissions.

**Folder name:** `TechNova_Share`

**Folder location:** `C:\TechNova_Share`

**Permissions configured:**
- `opsuser` – Read only
- `Administrators` – Full Control

**Verification command:**
```powershell
net share
```
  
**Result:**

A shared folder named `TechNova_Share` was created successfully. The folder permissions were configured to provide `opsuser` with Read access and the Administrators group with Full Control. The `net share` command was used to verify that the folder was shared. This configuration helps protect files by giving users only the permissions they need.


**Screenshots:**
![screenshot](<../screenshot/Screenshot 2026-12-20 154913.png>)
![screenshot](<../screenshot/Screenshot 2026-12-20 154948.png>)
![screenshot](<../screenshot/Screenshot 2026-12-20 155020.png>)
![screenshot](<../screenshot/Screenshot 2026-12-20 155048.png>)

---

## 5. Windows Defender Quick Scan

**Objective:** Scan the computer for security threats.

**Command used:**
```powershell
Start-MpScan -ScanType QuickScan
```

**Verification command:**
```powershell
Get-MpComputerStatus
```
  
**Result:**

A Windows Defender Quick Scan was started using PowerShell. The system security status was checked using `Get-MpComputerStatus`. The scan result was reviewed in Windows Security to check whether any threats were detected. The actual scan status and findings were recorded.

**Screenshot:**![screenshot](<../screenshot/Screenshot 2026-12-20 155809.png>)
![screenshot](../screenshot/Screenshot.png)
---

## 6. Conclusion

In Module 6, I performed basic Windows security tasks. I created a standard user, configured password policies, applied firewall rules, created a shared folder with permissions and performed a Windows Defender quick scan.

These tasks helped me understand basic user management, access control, firewall protection and system security.